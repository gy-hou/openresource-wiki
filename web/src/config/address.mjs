export const origin = 'https://gy-hou.github.io';
export const mount = '/openresource-wiki';

/** Author-facing root paths and public assets share one Pages mount. */
export function sitePath(path) {
  if (/^(?:[a-z]+:|\/\/|#)/i.test(path)) return path;
  if (path === mount || path.startsWith(mount + '/')) return path;
  return mount + '/' + path.replace(/^\/+/, '');
}
