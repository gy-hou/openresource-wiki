// Preserve the bookmark IDs emitted by the original MkDocs table of contents.
// New headings without this optional marker keep Astro's standard slug.
export default function legacyHeadings() {
  return function transform(tree, file) {
    const imported = Boolean(file.data.astro?.frontmatter?.source);
    let codeBlock = 0;
    function visit(node) {
      if (node.type === "element" && /^h[1-6]$/.test(node.tagName)) {
        const last = node.children.at(-1);
        const marker = last?.type === "comment"
          ? /^legacy:([^\s<>]+)$/.exec(last.value)
          : last?.type === "raw" && /^<!--legacy:([^\s<>]+)-->$/.exec(last.value);
        if (marker) {
          node.properties.id = marker[1];
          node.children.pop();
          const end = node.children.at(-1);
          if (end?.type === "text") end.value = end.value.trimEnd();
        }
      }
      if (imported && node.type === "element" && node.tagName === "pre") {
        const code = node.children.find((child) => child.tagName === "code");
        const lines = code?.children.filter((child) => child.tagName === "span" && child.properties?.class === "line");
        if (lines?.length) {
          for (const [index, line] of lines.entries()) {
            const suffix = codeBlock + "-" + (index + 1);
            line.properties.id = "__span-" + suffix;
            line.children.unshift({
              type: "element", tagName: "span",
              properties: {id: "__codelineno-" + suffix}, children: [],
            });
          }
          codeBlock++;
        }
      }
      node.children?.forEach(visit);
    }
    visit(tree);
  };
}
