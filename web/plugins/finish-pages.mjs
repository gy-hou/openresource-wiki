import {copyFile, mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';

/** Pages reads the error document at 404.html. Old MkDocs links also used /404/. */
export default function finishPages() {
  return { name: 'wiki-legacy-404', hooks: {
    'astro:build:done': async ({dir}) => {
      await mkdir(fileURLToPath(new URL('404/',dir)),{recursive:true});
      await copyFile(fileURLToPath(new URL('404.html',dir)), fileURLToPath(new URL('404/index.html',dir)));
    },
  }};
}
