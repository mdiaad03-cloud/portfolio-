// Inspect the rendered text without splitting it into spans or changing selection.
function hitText(x, y) {
  const pos = document.caretPositionFromPoint?.(x, y);
  const fallback = !pos && document.caretRangeFromPoint?.(x, y);
  const node = pos?.offsetNode ?? fallback?.startContainer;
  const offset = pos?.offset ?? fallback?.startOffset;
  if (node?.nodeType !== Node.TEXT_NODE) return;
  const text = node.data;
  const range = document.createRange();
  for (let i of [offset, offset - 1]) {
    if (i < 0 || i >= text.length) continue;
    if (i && /[\uDC00-\uDFFF]/.test(text[i])) i--;
    const letter = String.fromCodePoint(text.codePointAt(i));
    if (!letter.trim()) continue;
    range.setStart(node, i);
    range.setEnd(node, i + letter.length);
    const rect = range.getBoundingClientRect();
    if (x < rect.left - 1 || x > rect.right + 1 || y < rect.top || y > rect.bottom) continue;
    let start = i, end = i + letter.length;
    while (start > 0 && !/\s/.test(text[start - 1])) start--;
    while (end < text.length && !/\s/.test(text[end])) end++;
    range.setStart(node, start);
    range.setEnd(node, end);
    const line = [...range.getClientRects()].find(r => r.top <= y && r.bottom >= y);
    return { letter, word: text.slice(start, end), rect, line: line || rect, node, i };
  }
}

export function createTextReaction(layer) {
  const marker = layer.querySelector(".mo-letter");
  const underline = layer.querySelector(".mo-word");
  let previous, pending, expires = 0;
  function reset() {
    pending = previous = null;
    marker.style.opacity = underline.style.opacity = "0";
  }
  function point(event) {
    pending = { x: event.clientX, y: event.clientY, tap: event.pointerType === "touch" };
  }
  function update(now) {
    if (!pending) {
      if (previous && now > expires) reset();
      return;
    }
    const { x, y, tap } = pending;
    pending = null;
    const hit = hitText(x, y);
    if (!hit) return reset();
    expires = now + (tap ? 1550 : 1050);
    if (!tap && previous?.node === hit.node && previous.i === hit.i) return;
    previous = hit;
    const { rect, line } = hit;
    marker.style.cssText = `left:${rect.left - 1}px;top:${rect.top}px;width:${rect.width + 2}px;height:${rect.height}px;opacity:1`;
    underline.style.cssText = `left:${line.left}px;top:${line.bottom}px;width:${line.width}px;opacity:1`;
    marker.animate([{transform:"scale(.65)"},{transform:"scale(1.26)"},{transform:"scale(1)"}], {duration:210});
    return hit;
  }
  return { point, update, reset };
}
