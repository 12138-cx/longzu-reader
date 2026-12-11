/* Shared, offline bookshelf. Text is escaped before it reaches either reader. */
window.Bookshelf = (() => {
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function book({ title, subtitle = '', image = '', mark = '', tone = 0, label = '私人藏书' }) {
    const titleClass = title.length > 13 ? ' jacket-long' : title.length > 7 ? ' jacket-medium' : '';
    const markClass = mark.length > 1 ? ' emblem-small' : '';
    return `<span class="book-object tone-${Number(tone) % 6}" aria-hidden="true"><span class="book-front"><span class="jacket-design${titleClass}"><span class="jacket-label">${escape(label)}</span><span class="jacket-emblem${markClass}">${escape(mark || '藏')}</span><span class="jacket-title">${escape(title)}</span><span class="jacket-subtitle">${escape(subtitle)}</span></span>${image ? `<img class="jacket-image" src="${escape(image)}" alt="" loading="lazy" decoding="async">` : ''}<span class="binding-shade"></span></span></span>`;
  }
  // A damaged or missing cover gracefully exposes the complete typography underneath.
  document.addEventListener('error', e => {
    if (e.target.matches?.('.jacket-image')) e.target.remove();
  }, true);
  return { book, escape };
})();
