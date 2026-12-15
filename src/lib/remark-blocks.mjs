// Turns ::: directives in guides into styled blocks.
// Containers: picks > pick{tone badge}, proscons > pros/cons, stats, tip, warn, checklist, next
// Leaf: ::photo{id="unsplash-id" alt="..."}, ::buy{brand="key" label="..."} (renders only for active programs)
import { visit } from 'unist-util-visit';
import { AFFILIATES, goHref, isActive } from '../data/affiliates.mjs';

const CONTAINERS = new Set(['lead', 'picks', 'pick', 'proscons', 'pros', 'cons', 'stats', 'tip', 'warn', 'checklist', 'next']);
const img = (id, w, h) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=70`;

export default function remarkBlocks() {
  return (tree) => {
    visit(tree, (node, index, parent) => {
      if (node.type === 'containerDirective' && CONTAINERS.has(node.name)) {
        const a = node.attributes || {};
        const cls = ['rs-' + node.name];
        if (a.tone) cls.push(a.tone);
        node.data = { hName: node.name === 'tip' || node.name === 'warn' || node.name === 'next' ? 'aside' : 'div', hProperties: { className: cls } };
        const first = node.children[0];
        if (first && first.type === 'paragraph' && first.data && first.data.directiveLabel) {
          first.data = { hName: 'p', hProperties: { className: ['rs-label'] } };
        }
        if (a.badge) node.children.unshift({ type: 'paragraph', data: { hName: 'p', hProperties: { className: ['rs-badge'] } }, children: [{ type: 'text', value: a.badge }] });
        return;
      }
      if (node.type === 'leafDirective' && node.name === 'photo') {
        const { id, alt = '' } = node.attributes || {};
        node.data = {
          hName: 'figure',
          hProperties: { className: ['rs-photo'] },
          hChildren: [
            { type: 'element', tagName: 'img', properties: { src: img(id, 1200, 750), srcSet: `${img(id, 640, 400)} 640w, ${img(id, 1200, 750)} 1200w`, sizes: '(max-width: 760px) 100vw, 720px', alt, width: 1200, height: 750, loading: 'lazy', decoding: 'async' }, children: [] },
            { type: 'element', tagName: 'figcaption', properties: {}, children: [
              { type: 'text', value: alt + '. Photo: ' },
              { type: 'element', tagName: 'a', properties: { href: `https://unsplash.com/photos/${id}`, rel: 'nofollow noopener', target: '_blank' }, children: [{ type: 'text', value: 'Unsplash' }] },
            ] },
          ],
        };
        node.children = [];
        return;
      }
      if (node.type === 'leafDirective' && node.name === 'buy') {
        const { brand = '', label } = node.attributes || {};
        if (!isActive(brand)) { parent.children.splice(index, 1); return index; }
        node.data = {
          hName: 'p',
          hProperties: { className: ['rs-buy'] },
          hChildren: [{ type: 'element', tagName: 'a', properties: { className: ['btn-cta'], href: goHref(brand), rel: 'sponsored nofollow', 'data-aff': brand }, children: [{ type: 'text', value: label || `Check price at ${AFFILIATES[brand].name}` }] }],
        };
        node.children = [];
        return;
      }
      // Anything else that looks like a directive goes back to plain text.
      if ((node.type === 'textDirective' || node.type === 'leafDirective' || node.type === 'containerDirective') && parent) {
        const prefix = node.type === 'textDirective' ? ':' : node.type === 'leafDirective' ? '::' : ':::';
        parent.children.splice(index, 1, { type: 'text', value: prefix + node.name }, ...(node.children || []));
        return index;
      }
    });
  };
}
