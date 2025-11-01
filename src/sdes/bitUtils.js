export const permute = (bits, table) => table.map((i) => bits[i - 1]);

export const split = (bits) => {
  const mid = bits.length / 2;
  return { left: bits.slice(0, mid), right: bits.slice(mid) };
};

export const leftRotate = (bits, by = 1) => {
  const n = bits.length;
  const r = by % n;
  return bits.slice(r).concat(bits.slice(0, r));
};

export function xorBits(a, b) {
  const out = [];
  for (let i = 0; i < a.length; i++) {
    out[i] = a[i] === b[i] ? 0 : 1;
  }
  return out;
}

export function bitsToInt(bits) {
  let acc = 0;
  for (const b of bits) {
    acc = acc * 2 + (b ? 1 : 0);
  }
  return acc;
}
export function intToBits(num, width) {
  if (!Number.isInteger(num) || num < 0)
    throw new Error('num must be a non-negative integer');
  if (!Number.isInteger(width) || width <= 0)
    throw new Error('width must be a positive integer');

  const out = new Array(width).fill(0);
  let v = num;
  for (let i = width - 1; i >= 0; i--) {
    out[i] = v & 1; 
    v >>>= 1;
  }
  
  return out;
}

export const bitsToString = (bits) => bits.join('');
export const stringToBits = (str) =>
  str.split('').map((c) => (c === '1' ? 1 : 0));
