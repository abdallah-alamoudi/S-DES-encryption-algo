import React from 'react';
import { isValidKey } from '../utils/validateKey.js';

export default function KeyInput({ value, onChange }) {
  const valid = isValidKey(value);
  const len = value.length;
  return (
    <div>
      <div className='flex items-center justify-between mb-2'>
        <label className='block text-sm font-medium text-slate-200'>
          Key (10 bits)
        </label>
        <span
          className={`text-xs font-mono ${
            valid ? 'text-emerald-300' : 'text-amber-300'
          }`}
        >
          {len}/10
        </span>
      </div>
      <input
        className={`w-full rounded-xl bg-slate-900/60 border p-3 font-mono tracking-widest uppercase outline-none focus:ring-2 transition ${
          valid
            ? 'border-emerald-400/40 focus:ring-emerald-400/30'
            : 'border-amber-400/40 focus:ring-amber-400/30'
        }`}
        type='text'
        inputMode='numeric'
        autoComplete='off'
        spellCheck={false}
        placeholder='e.g. 1010000010'
        value={value}
        onChange={(e) =>
          onChange(e.target.value.replace(/[^01]/g, '').slice(0, 10))
        }
      />
      {!valid && (
        <p className='mt-2 text-sm text-amber-300'>
          Key must be exactly 10 characters of 0 or 1.
        </p>
      )}
    </div>
  );
}
