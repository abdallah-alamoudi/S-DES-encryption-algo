import { p10, p8 } from './tables.js';
import { permute, split, leftRotate } from './bitUtils.js';

// Generate k1, k2 from 10-bit key
export const generateKeys = (key10) => {
  const p10k = permute(key10, p10);
  const { left: L0, right: R0 } = split(p10k);

  const L1 = leftRotate(L0, 1);
  const R1 = leftRotate(R0, 1);
  const k1 = permute([...L1, ...R1], p8);

  const L2 = leftRotate(L1, 2);
  const R2 = leftRotate(R1, 2);
  const k2 = permute([...L2, ...R2], p8);

  return { k1, k2 };
};
