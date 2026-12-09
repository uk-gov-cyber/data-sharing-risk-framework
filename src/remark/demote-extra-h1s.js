/**
 * Some of the repository's Markdown uses several h1 headings per page.
 * Docusaurus uses the first as the page title, so this demotes any later h1s
 * to h2s so they appear in the page's contents list.
 */
module.exports = function demoteExtraH1s() {
  return (tree) => {
    let seenH1 = false;
    for (const node of tree.children) {
      if (node.type === 'heading' && node.depth === 1) {
        if (seenH1) {
          node.depth = 2;
        }
        seenH1 = true;
      }
    }
  };
};
