// Computes the stats PaperMod showed under each post, matching Hugo's numbers:
// word count, reading time, and the auto-summary used for meta descriptions.

const SUMMARY_WORDS = 70; // Hugo's default summaryLength

/** Plain text of an mdast node; <br> becomes a newline, inline text is joined as-is. */
function plain(node) {
  if (node.type === 'text' || node.type === 'inlineCode' || node.type === 'code') return node.value;
  if (node.type === 'break') return '\n';
  if (!node.children) return '';
  const sep = node.type === 'list' || node.type === 'listItem' || node.type === 'root' ? '\n' : '';
  return node.children.map(plain).join(sep);
}

const countWords = (text) => text.split(/\s+/).filter(Boolean).length;

/**
 * Smart quotes read across hard line breaks, so a line starting with " after a <br>
 * became a closing quote. A line never starts with a closing quote: use the opening
 * one, as Hugo did. (Handles both straight and already-curled quotes.)
 */
function fixQuotesAfterBreaks(node) {
  if (!node.children) return;
  node.children.forEach((child, i) => {
    if (child.type === 'text' && node.children[i - 1]?.type === 'break') {
      child.value = child.value.replace(/^(\s*)["\u201D]/, '$1\u201C');
    }
    fixQuotesAfterBreaks(child);
  });
}

export function remarkPostStats() {
  return (tree, file) => {
    fixQuotesAfterBreaks(tree);
    const blocks = tree.children.filter((n) => n.type !== 'yaml' && n.type !== 'html');
    const wordCount = countWords(blocks.map(plain).join('\n'));

    // Hugo's auto-summary: whole blocks until at least SUMMARY_WORDS words.
    const picked = [];
    let words = 0;
    for (const block of blocks) {
      if (words >= SUMMARY_WORDS) break;
      const text = plain(block).trim();
      picked.push(text);
      words += countWords(text);
    }

    const fm = file.data.astro.frontmatter;
    fm.wordCount = wordCount;
    // Hugo: (words + 212) / 213, integer division.
    fm.readingTime = Math.floor((wordCount + 212) / 213);
    fm.autoSummary = picked.join('\n');
  };
}
