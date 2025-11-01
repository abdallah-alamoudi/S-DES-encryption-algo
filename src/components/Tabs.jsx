import React from 'react';

export default function Tabs({ active, onChange }) {
  const Tab = ({ id, children }) => (
    <button
      onClick={() => onChange(id)}
      className={`cursor-pointer px-4 py-2 rounded-xl text-sm font-medium border transition ${
        active === id
          ? 'bg-indigo-500/90 border-indigo-400/40 text-white shadow'
          : 'bg-slate-800/60 border-white/10 hover:bg-slate-800 text-slate-200'
      }`}
    >
      {children}
    </button>
  );
  return (
    <div className='flex gap-2'>
      <Tab id='encrypt'>Encrypt</Tab>
      <Tab id='decrypt'>Decrypt</Tab>
    </div>
  );
}
