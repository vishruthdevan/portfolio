// Turns a bullet like "- Courses: A, B, C" into a labelled list of courses,
// so long course runs on the education page render as a tidy grid instead of a
// wall of comma-separated text. The Markdown stays as written.

const PATTERN = /^\s*Courses:\s*/i;

function walk(node, fn) {
  fn(node);
  node.children?.forEach((child) => walk(child, fn));
}

const text = (value) => ({ type: 'text', value });
const el = (tagName, className, children) => ({
  type: 'element',
  tagName,
  properties: className ? { className: [className] } : {},
  children,
});

export function rehypeCourseLists() {
  return (tree) => {
    walk(tree, (node) => {
      if (node.type !== 'element' || node.tagName !== 'li') return;
      // Only plain-text bullets (tight lists); anything with markup is left alone.
      const kids = node.children.filter((c) => !(c.type === 'text' && !c.value.trim()));
      if (kids.length !== 1 || kids[0].type !== 'text' || !PATTERN.test(kids[0].value)) return;

      const courses = kids[0].value.replace(PATTERN, '').split(',').map((s) => s.trim()).filter(Boolean);
      node.properties = { ...node.properties, className: ['course-list'] };
      node.children = [
        el('span', 'course-list-label', [text('Courses')]),
        el('ul', null, courses.map((c) => el('li', null, [text(c)]))),
      ];
    });
  };
}
