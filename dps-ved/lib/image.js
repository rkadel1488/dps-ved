// Shrinks an image so it fits in browser storage.
// shortcut: stored as a data URL in localStorage, move to Firebase Storage once it is connected.
export const resizeImage = (file, maxSide = 200) => new Promise((resolve, reject) => {
  const img = new Image();
  img.onload = () => {
    const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(img.src);
    resolve(canvas.toDataURL('image/jpeg', 0.8));
  };
  img.onerror = reject;
  img.src = URL.createObjectURL(file);
});

// Strips anything that could run code from editor HTML before it is saved and shown again.
export function sanitizeHtml(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('script,style,iframe,object,embed,link,meta,form,input,button').forEach((el) => el.remove());
  doc.querySelectorAll('*').forEach((el) => {
    for (const { name, value } of [...el.attributes]) {
      const bad = name.startsWith('on') || (['href', 'src', 'xlink:href'].includes(name) && /^\s*(javascript|vbscript|data):/i.test(value));
      if (bad) el.removeAttribute(name);
    }
    if (el.tagName === 'A') { el.setAttribute('target', '_blank'); el.setAttribute('rel', 'noopener noreferrer'); }
  });
  return doc.body.innerHTML;
}
