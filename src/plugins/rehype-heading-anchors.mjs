// Appends PaperMod's hidden "#" anchor link to every heading that has an id,
// so headings render exactly as they did with Hugo.

function walk(node, fn) {
  fn(node);
  if (node.children) node.children.forEach((child) => walk(child, fn));
}

export function rehypeHeadingAnchors() {
  return (tree) => {
    walk(tree, (node) => {
      if (node.type !== 'element' || !/^h[1-6]$/.test(node.tagName)) return;
      const id = node.properties?.id;
      if (!id) return;
      node.children.push({
        type: 'element',
        tagName: 'a',
        properties: { hidden: true, className: ['anchor'], ariaHidden: 'true', href: `#${id}` },
        children: [{ type: 'text', value: '#' }],
      });
    });
  };
}
