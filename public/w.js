/* GolfSimSpecs widget view: show one tool, size the frame, send clicks to a new tab. */
(function (doc) {
  var host = doc.querySelector('main');
  var keep = doc.querySelector('[data-widget]') || doc.querySelector('form.calc') || doc.querySelector('main table');
  if (!host || !keep) { doc.body.setAttribute('data-widget-ready', ''); return; }
  if (keep.tagName === 'TABLE') {
    var pane = doc.createElement('div');
    pane.className = 'gw-pane';
    keep.parentNode.replaceChild(pane, keep);
    pane.appendChild(keep);
    keep = pane;
  }
  var path = [];
  for (var el = keep; el && el !== host; el = el.parentNode) path.push(el);
  path.forEach(function (node) {
    Array.prototype.slice.call(node.parentNode.children).forEach(function (sib) {
      if (sib !== node && !/SCRIPT|STYLE|TEMPLATE/.test(sib.nodeName)) sib.setAttribute('hidden', '');
    });
    if (node.parentNode !== host) node.parentNode.classList.add('gw-flat');
  });
  if (!keep.querySelector('figcaption, h2, h3')) {
    var head = doc.createElement('div');
    head.className = 'gw-title';
    head.textContent = (doc.querySelector('h1') || {}).textContent || '';
    host.insertBefore(head, host.firstChild);
  }
  Array.prototype.forEach.call(doc.links, function (a) { a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener'); });
  doc.body.setAttribute('data-widget-ready', '');
  var last = 0;
  function size() {
    var h = Math.ceil(doc.body.getBoundingClientRect().height);
    if (h !== last && window.parent !== window) { last = h; window.parent.postMessage({ gssWidget: location.pathname.split('/')[2], height: h }, '*'); }
  }
  if ('ResizeObserver' in window) new ResizeObserver(size).observe(doc.body);
  window.addEventListener('load', size);
  size();
})(document);
