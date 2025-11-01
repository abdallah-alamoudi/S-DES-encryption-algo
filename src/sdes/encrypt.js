import { ip, invIp, ep, p4, s0, s1 } from './tables.js';
import {
  permute,
  split,
  xorBits,
  intToBits,
  bitsToInt,
  bitsToString,
} from './bitUtils.js';
import { generateKeys } from './keys.js';
import { toUtf8Bytes, bytesToHex, keyStringToBits10 } from './codec.js';

// Encrypt ONE 8-bit block and collect a full trace
function encryptBlockVerbose(ptByte, k1, k2) {
  const ptBits = intToBits(ptByte & 0xff, 8);

  const IPb = permute(ptBits, ip);
  const { left: L0, right: R0 } = split(IPb);

  // Round 1 (k1)
  const EP1 = permute(R0, ep);
  const X1 = xorBits(EP1, k1);
  const { left: X1L, right: X1R } = split(X1);
  const s0Row1 = (X1L[0] << 1) | X1L[3],
    s0Col1 = (X1L[1] << 1) | X1L[2];
  const s1Row1 = (X1R[0] << 1) | X1R[3],
    s1Col1 = (X1R[1] << 1) | X1R[2];
  const s0Out1 = intToBits(s0[s0Row1][s0Col1], 2);
  const s1Out1 = intToBits(s1[s1Row1][s1Col1], 2);
  const P4_1 = permute([...s0Out1, ...s1Out1], p4);
  const L1 = xorBits(L0, P4_1),
    R1 = R0;

  // swap
  const Ls = R1,
    Rs = L1;

  // Round 2 (k2)
  const EP2 = permute(Rs, ep);
  const X2 = xorBits(EP2, k2);
  const { left: X2L, right: X2R } = split(X2);
  const s0Row2 = (X2L[0] << 1) | X2L[3],
    s0Col2 = (X2L[1] << 1) | X2L[2];
  const s1Row2 = (X2R[0] << 1) | X2R[3],
    s1Col2 = (X2R[1] << 1) | X2R[2];
  const s0Out2 = intToBits(s0[s0Row2][s0Col2], 2);
  const s1Out2 = intToBits(s1[s1Row2][s1Col2], 2);
  const P4_2 = permute([...s0Out2, ...s1Out2], p4);
  const L2 = xorBits(Ls, P4_2),
    R2 = Rs;

  const preInv = [...L2, ...R2];
  const ctBits = permute(preInv, invIp);
  const ctByte = bitsToInt(ctBits) & 0xff;

  const trace = {
    ptByteHex: ptByte.toString(16).padStart(2, '0'),
    ptBits: bitsToString(ptBits),
    IP: bitsToString(IPb),
    L0: bitsToString(L0),
    R0: bitsToString(R0),
    round1: {
      EP: bitsToString(EP1),
      XorK1: bitsToString(X1),
      s0In: bitsToString(X1L),
      s1In: bitsToString(X1R),
      s0Out: bitsToString(s0Out1),
      s1Out: bitsToString(s1Out1),
      P4: bitsToString(P4_1),
      L1: bitsToString(L1),
      R1: bitsToString(R1),
    },
    swap: { Ls: bitsToString(Ls), Rs: bitsToString(Rs) },
    round2: {
      EP: bitsToString(EP2),
      XorK2: bitsToString(X2),
      s0In: bitsToString(X2L),
      s1In: bitsToString(X2R),
      s0Out: bitsToString(s0Out2),
      s1Out: bitsToString(s1Out2),
      P4: bitsToString(P4_2),
      L2: bitsToString(L2),
      R2: bitsToString(R2),
    },
    preInv: bitsToString(preInv),
    ctBits: bitsToString(ctBits),
    ctByteHex: ctByte.toString(16).padStart(2, '0'),
  };

  return { ctByte, trace };
}

// Public API: plaintext string + 10-bit key string → { cipherHex, k1, k2, traces }
export function encryptStringToHexVerbose(plaintext, keyBitsString) {
  const key10 = keyStringToBits10(keyBitsString);
  const { k1, k2 } = generateKeys(key10);

  const input = toUtf8Bytes(plaintext);
  const out = new Uint8Array(input.length);
  const traces = [];

  for (let i = 0; i < input.length; i++) {
    const { ctByte, trace } = encryptBlockVerbose(input[i], k1, k2);
    out[i] = ctByte;
    trace.blockIndex = i;
    traces.push(trace);
  }

  return {
    cipherHex: bytesToHex(out),
    k1: bitsToString(k1),
    k2: bitsToString(k2),
    traces,
  };
}

export function encryptStringToHex(plaintext, keyBitsString) {
  return encryptStringToHexVerbose(plaintext, keyBitsString).cipherHex;
}
