import { getWiki } from '../../lib/wiki';
export async function GET() {
  return Response.json((await getWiki()).documents);
}
