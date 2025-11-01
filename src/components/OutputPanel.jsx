import React from 'react';
import { groupHex } from '../utils/formatHex.js';

export function HexOutput({ hex, onCopy }) {
  const bytes = hex ? hex.length / 2 : 0;
  return (
    <div>
      <label className='block text-sm font-medium text-slate-200 mb-2'>
        Cipher text (hex)
      </label>
      <div
        className={`min-h-[3.25rem] w-full rounded-xl bg-slate-900/60 border border-white/10 flex items-center justify-between px-4 py-3 ${
          hex ? 'ring-1 ring-emerald-400/20' : ''
        }`}
      >
        <div className='font-mono text-base tracking-widest select-all break-all pr-3'>
          {groupHex(hex) || <span className='text-slate-500'>—</span>}
        </div>
        <button
          onClick={onCopy}
          disabled={!hex}
          className='cursor-pointer ml-3 shrink-0 px-3 py-2 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-white/10 disabled:opacity-40'
        >
          Copy
        </button>
      </div>
      {hex && <p className='mt-2 text-xs text-slate-400'>{bytes} byte(s)</p>}
    </div>
  );
}

export function TextOutput({ label = 'Plaintext', text, onCopy }) {
  return (
    <div>
      <label className='block text-sm font-medium text-slate-200 mb-2'>
        {label}
      </label>
      <div
        className={`min-h-[3.25rem] w-full rounded-xl bg-slate-900/60 border border-white/10 flex items-center justify-between px-4 py-3 ${
          text ? 'ring-1 ring-sky-400/20' : ''
        }`}
      >
        <div className='select-all pr-3 break-words'>
          {text || <span className='text-slate-500'>—</span>}
        </div>
        <button
          onClick={onCopy}
          disabled={!text}
          className='cursor-pointer ml-3 shrink-0 px-3 py-2 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-white/10 disabled:opacity-40'
        >
          Copy
        </button>
      </div>
    </div>
  );
}
