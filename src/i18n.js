// ================= app language: menus and instructions in the learner's own language (data/ui.txt: English | id | vi | zh | tl | ceb | ko | ja | es | fr) =================
// The screens are written in English. In an English course each interface text is swapped right after it is drawn, before the phone paints it.
// {} in a row stands for anything (a number, a word); {1}, {2} in a translation pick them in another order. Lesson content (SKIP) is never touched.
const UID = {}, UIN = new WeakMap(), SKIP = '.word,.wd,.tl,.sr,.bub,.slw,.slen,.bigw,.tx,.gl,.wseg,.hook,.postcard,.pat,.rkey,.hk0,.hk1,.hk2,#who,#smsg b,#ansr b,[data-lang]';
const uiDict = k => UID[k] || (UID[k] = (() => {
  const c = ORDER.indexOf(k) + 1, ex = new Map(), pt = [];
  UI.trim().split('\n').forEach(l => { const f = l.split(' | ');
    f[0].includes('{}') ? pt.push([new RegExp('^' + f[0].split('{}').map(x => x.replace(/[.*+?^$()|[\]\\{}]/g, '\\$&')).join('(.+?)') + '$'), f[c]]) : ex.set(f[0], f[c]); });
  return { ex, pt, memo: new Map() };
})());
function uiFind(D, t) { // the whole text, then its parts around a dot, then a pattern, then sentence by sentence
  if (D.ex.has(t)) return D.ex.get(t);
  if (t.includes(' · ')) return t.split(/( · )/).map(p => ui(p, D)).join('');
  for (const [re, b] of D.pt) { const m = t.match(re); if (m) { let i = 1; return b.replace(/\{(\d?)\}/g, (_, n) => uiFind(D, m[n || i++])); } }
  const parts = t.match(/[.!?…。！？]*[^.!?…。！？]+[.!?…。！？]*\s*/g);
  return parts && parts.length > 1 ? parts.map(p => ui(p, D)).join('') : t;
}
function ui(s, D = uiDict(X.nat)) {
  const t = s.trim(); if (!/[a-z]/i.test(t)) return s;
  if (!D.memo.has(t)) D.memo.set(t, uiFind(D, t));
  return s.replace(t, () => D.memo.get(t));
}
function uiSet(n, key, get, set) { // keep the English original, so the same node can go back or change language
  const m = UIN.get(n) || {}, now = get(), o = m[key] && m[key][1] === now ? m[key][0] : now, v = X.nat ? ui(o) : o;
  m[key] = [o, v]; UIN.set(n, m); if (v !== now) set(v);
}
function uiWalk(root) {
  const text = n => { if (n.parentElement && !n.parentElement.closest(SKIP)) uiSet(n, 't', () => n.data, v => { n.data = v; }); };
  if (root.nodeType === 3) return text(root);
  if (root.nodeType !== 1) return;
  const w = document.createTreeWalker(root, 4); while (w.nextNode()) text(w.currentNode);
  [root, ...root.querySelectorAll('[placeholder],[aria-label]')].forEach(e => ['placeholder', 'aria-label'].forEach(a => { if (e.hasAttribute(a) && !e.closest('[data-lang]')) uiSet(e, a, () => e.getAttribute(a), v => e.setAttribute(a, v)); }));
}
new MutationObserver(ms => { if (X.nat) ms.forEach(m => m.type === 'childList' ? m.addedNodes.forEach(uiWalk) : uiWalk(m.target)); }).observe(document.body, { childList: true, subtree: true, characterData: true });
