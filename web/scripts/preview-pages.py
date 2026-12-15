"""Serve dist with project-site directory redirects and GitHub Pages' custom 404 behavior."""
import argparse
from functools import partial
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

class Preview(SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        try:
            super().log_message(format, *args)
        except OSError:
            pass

    def send_head(self):
        request = urlsplit(self.path)
        if request.path in ("/", self.mount):
            self.send_response(HTTPStatus.MOVED_PERMANENTLY)
            self.send_header("Location", request._replace(path=self.mount+"/").geturl())
            self.send_header("Content-Length", "0")
            self.end_headers()
            return None
        if not request.path.startswith(self.mount + "/"):
            self.send_error(HTTPStatus.NOT_FOUND)
            return None
        return super().send_head()

    def translate_path(self, path):
        request = urlsplit(path)
        relative = request.path[len(self.mount):]
        return super().translate_path(relative)

    def list_directory(self, _):
        self.send_error(HTTPStatus.NOT_FOUND)
        return None

    def send_error(self, code, message=None, explain=None):
        if code != HTTPStatus.NOT_FOUND:
            return super().send_error(code,message,explain)
        data = (Path(self.directory)/"404.html").read_bytes()
        self.send_response(code)
        self.send_header("Content-Type","text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        if self.command != "HEAD": self.wfile.write(data)

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=4322)
    args=parser.parse_args()
    directory=Path(__file__).resolve().parents[1]/"dist"
    if not (directory/"404.html").is_file(): parser.error("请先运行 pnpm build")
    sitemap_line=next(line for line in (directory/"robots.txt").read_text().splitlines() if line.startswith("Sitemap: "))
    Preview.mount=urlsplit(sitemap_line.removeprefix("Sitemap: ")).path.removesuffix("/sitemap.xml")
    with ThreadingHTTPServer((args.host,args.port),partial(Preview,directory=str(directory))) as server:
        print(f"本地生产预览 http://{args.host}:{server.server_port}{Preview.mount}/",flush=True)
        server.serve_forever()
