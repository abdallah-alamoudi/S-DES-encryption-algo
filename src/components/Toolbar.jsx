import React from 'react';

export default function Toolbar({
  onPrimary,
  primaryLabel = 'Encrypt',
  onSecondary,
  onTertiary,
  disabled,
}) {
  return (
    <div className='flex flex-wrap gap-3'>
      <button
        onClick={onPrimary}
        disabled={disabled}
        className={`cursor-pointer px-5 py-3 rounded-xl font-medium shadow-lg transition focus:outline-none ${
          !disabled
            ? 'bg-indigo-500 hover:bg-indigo-400 focus:ring-4 focus:ring-indigo-400/30'
            : 'bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed'
        }`}
      >
        {primaryLabel}
      </button>
      <button
        onClick={onSecondary}
        className='cursor-pointer px-4 py-3 rounded-xl font-medium bg-slate-800/70 hover:bg-slate-800 border border-white/10'
      >
        Try sample
      </button>
      <button
        onClick={onTertiary}
        className='cursor-pointer px-4 py-3 rounded-xl font-medium bg-slate-800/70 hover:bg-slate-800 border border-white/10'
      >
        Reset
      </button>
    </div>
  );
}
