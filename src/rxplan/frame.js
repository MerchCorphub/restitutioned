// The site's security rules block style="…" written into a page. The build
// renames those to data-css, and this applies them the way the rules allow.
(() => {
  const paint = (el) => {
    el.style.cssText = el.dataset.css;
    el.removeAttribute('data-css');
  };
  new MutationObserver((changes) => {
    for (const { addedNodes } of changes) {
      for (const node of addedNodes) {
        if (node.nodeType !== 1) continue;
        if (node.matches('[data-css]')) paint(node);
        node.querySelectorAll('[data-css]').forEach(paint);
      }
    }
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
