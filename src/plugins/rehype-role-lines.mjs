// Turns a role paragraph written as
//   **Software Engineer**
//   Jan 2026 - Present | San Francisco
// into a structured block: title with the dates beside it, then the location
// on a quiet line below. The Markdown keeps the simple "|" format.
// Paragraphs that don't start with bold text followed by a year are left alone.

function walk(node, fn) {
  fn(node);
  node.children?.forEach((child) => walk(child, fn));
}

const plain = (node) =>
  node.type === 'text' ? node.value : (node.children ?? []).map(plain).join('');

const el = (tagName, className, children) => ({
  type: 'element',
  tagName,
  properties: { className: [className] },
  children,
});
const text = (value) => ({ type: 'text', value });

export function rehypeRoleLines() {
  return (tree) => {
    walk(tree, (node) => {
      if (node.type !== 'element' || node.tagName !== 'p') return;
      const [first, ...rest] = node.children;
      if (first?.type !== 'element' || first.tagName !== 'strong') return;

      const details = rest.filter((c) => !(c.type === 'element' && c.tagName === 'br')).map(plain).join(' ').trim();
      const parts = details.split('|').map((s) => s.trim()).filter(Boolean);
      if (!parts.length || !/\d{4}/.test(parts[0])) return;

      // "Jan 2026 - Present" -> "Jan 2026 – Present"
      const dates = parts[0].replace(/\s*[-–—]\s*/g, ' – ');
      // Anything after the dates (the location) goes on the line below.
      const meta = parts.slice(1).join(', ');

      node.tagName = 'div';
      node.properties = { className: ['role'] };
      node.children = [
        el('div', 'role-head', [
          el('strong', 'role-title', first.children),
          el('span', 'role-dates', [text(dates)]),
        ]),
        ...(meta ? [el('div', 'role-meta', [text(meta)])] : []),
      ];
    });
  };
}
