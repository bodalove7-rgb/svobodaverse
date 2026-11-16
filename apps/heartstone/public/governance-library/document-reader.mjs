/* Source readers only. Original bytes remain authoritative. No HTML is executed. */
export const MAX_FILE_BYTES = 10 * 1024 * 1024;
export const MAX_TEXT_CHARS = 4 * 1024 * 1024;
export async function sha256(bytes) {
  if (globalThis.crypto?.subtle) return [...new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))].map(n => n.toString(16).padStart(2, '0')).join('');
  const { default: digest } = await import('./vendor/sha256-0.11.0.mjs');
  return digest(new Uint8Array(bytes));
}
function inlineText(node) {
  if (node.nodeType !== 1) return '';
  if (node.localName === 't') return node.textContent || '';
  if (node.localName === 'tab') return '\t';
  if (node.localName === 'br' || node.localName === 'cr') return '\n';
  // Do not present tracked deletions, field instructions, or hidden XML as prose.
  if (['del', 'instrText'].includes(node.localName)) return '';
  return [...node.children].map(inlineText).join('');
}
function blocks(node) {
  return [...node.children].flatMap(child => {
    if (child.localName === 'p') return [inlineText(child)];
    if (child.localName === 'tbl') return [...child.children].filter(x => x.localName === 'tr').map(row =>
      [...row.children].filter(x => x.localName === 'tc').map(cell => blocks(cell).join('\n')).join('\t'));
    if (['sdt', 'sdtContent', 'customXml'].includes(child.localName)) return blocks(child);
    return [];
  });
}
export async function readDocument(name, buffer) {
  if (!(buffer instanceof ArrayBuffer) || buffer.byteLength > MAX_FILE_BYTES) throw Error('Choose a document no larger than 10 MB.');
  const extension = name.toLowerCase().split('.').at(-1);
  if (!['docx', 'md', 'txt'].includes(extension)) throw Error('Supported files: Word .docx, Markdown .md, and plain text .txt.');
  let text, note;
  if (extension === 'docx') {
    const { unzipSync } = await import('./vendor/fflate-0.8.2.mjs');
    let seen = false;
    const files = unzipSync(new Uint8Array(buffer), { filter(file) {
      if (file.name !== 'word/document.xml') return false;
      if (seen) throw Error('This Word file has ambiguous main-document entries. Keep the original for review.');
      seen = true;
      if (file.originalSize > 12 * 1024 * 1024) throw Error('The Word text is too large for this reader. Keep the original and use Word.');
      return true;
    }});
    if (!files['word/document.xml']) throw Error('The Word document could not be read. Encrypted or older .doc files are not supported.');
    const xml = new TextDecoder('utf-8', { fatal: true }).decode(files['word/document.xml']);
    if (/<!DOCTYPE|<!ENTITY/i.test(xml)) throw Error('This document contains unsupported XML declarations. Keep its original for review.');
    const document = new DOMParser().parseFromString(xml, 'application/xml');
    if (document.querySelector('parsererror')) throw Error('The Word document contains unreadable XML.');
    const body = document.getElementsByTagNameNS('*', 'body')[0];
    if (!body) throw Error('The Word document has no readable body.');
    text = blocks(body).join('\n');
    note = 'Word body text in document order; table cells use tabs. Original formatting, images, comments and headers remain in the original Word file. No summary or rewriting.';
  } else {
    text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(buffer);
    note = 'Original UTF-8 text, including Markdown punctuation and line breaks. No summary or rewriting.';
  }
  if (text.length > MAX_TEXT_CHARS) throw Error('The extracted text exceeds this reader’s 4-million-character limit.');
  return { text, note, extension };
}
