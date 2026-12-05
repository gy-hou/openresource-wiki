import {sitePath} from '../src/config/address.mjs';

/** Keep ordinary Markdown root links portable between preview and Pages. */
export default function publishedPaths() {
  return function transform(tree) {
    function visit(node) {
      if (node.type === 'element') {
        for (const attr of ['href','src','poster','action']) {
          const value = node.properties?.[attr];
          if (typeof value === 'string' && value.startsWith('/')) {
            node.properties[attr] = sitePath(value);
          }
        }
      }
      node.children?.forEach(visit);
    }
    visit(tree);
  };
}
