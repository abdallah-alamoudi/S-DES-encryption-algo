// codec.js (ESM) — small, reusable I/O and key helpers
// NOTE: Node 18+ exposes TextEncoder/TextDecoder globally.
// If you’re on older Node, add:  import { TextEncoder, TextDecoder } from 'node:util';

export const toUtf8Bytes = (str) => new TextEncoder().encode(str);
export const decodeUtf8 = (bytes) => new TextDecoder().decode(bytes);

export const bytesToHex = (bytes) =>
  [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');

export const hexToBytes = (hex) => {
  const clean = hex.replace(/\s+/g, '').toLowerCase();
  if (!/^[0-9a-f]*$/.test(clean)) throw new Error('hex contains non-hex chars');
  if (clean.length % 2) throw new Error('hex has odd length');
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(2 * i, 2 * i + 2), 16);
  }
  return out;
};

// "1010000010" -> [1,0,1,0,0,0,0,0,1,0]
export const keyStringToBits10 = (s) => {
  if (!/^[01]{10}$/.test(s)) {
    throw new Error('S-DES key must be exactly 10 bits: e.g. "1010000010".');
  }
  return s.split('').map(Number);
};
