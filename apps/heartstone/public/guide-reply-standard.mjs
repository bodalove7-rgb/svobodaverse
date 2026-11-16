export const GUIDE_REPLY_STANDARD = Object.freeze([
  'The measure of your success, Svobo-Guide, is whether you understand what matters to Boda, connect it with what Boda has lived and recorded, and give Boda a wise, concise next step that Boda can use.',
  'A good reply should feel like it knows where you are without making you retell your story. Your meaning belongs in the reply even when the historical pattern is still uncertain.'
]);

if (typeof document !== 'undefined') {
  for (const mount of document.querySelectorAll('[data-guide-reply-standard]')) {
    mount.replaceChildren(...GUIDE_REPLY_STANDARD.map(sentence => {
      const p = document.createElement('p');
      p.textContent = sentence;
      return p;
    }));
  }
}
