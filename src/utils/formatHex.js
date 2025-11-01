export const groupHex = (hex) =>
  hex ? hex.replace(/(..)/g, '$1 ').trim() : '';
export const sanitizeHex = (s) => s.replace(/[^0-9a-fA-F]/g, '').toLowerCase();
export const isEvenLengthHex = (s) => s.length % 2 === 0;
