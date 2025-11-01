import React from 'react';

export function TextArea({ value, onChange, placeholder, rows = 3 }) {
  return (
    <textarea
      className='w-full rounded-xl bg-slate-900/60 border border-white/10 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30 outline-none p-4 placeholder:text-slate-500'
      rows={rows}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export function Input({
  value,
  onChange,
  placeholder,
  className = '',
  ...props
}) {
  return (
    <input
      {...props}
      className={
        'w-full rounded-xl bg-slate-900/60 border border-white/10 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/30 outline-none p-3 placeholder:text-slate-500 ' +
        className
      }
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
  );
}
