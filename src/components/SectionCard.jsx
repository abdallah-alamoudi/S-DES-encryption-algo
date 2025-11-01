import React from 'react';

export default function SectionCard({ title, subtitle, right, children }) {
  return (
    <section className='relative rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 shadow-xl overflow-hidden'>
      <div className='absolute inset-0 -z-10 opacity-30 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent' />
      <div className='p-6 sm:p-8'>
        <div className='flex items-start justify-between gap-4 mb-4'>
          <div>
            <h2 className='text-lg font-semibold text-slate-100'>{title}</h2>
            {subtitle && (
              <p className='text-slate-300 text-sm mt-1'>{subtitle}</p>
            )}
          </div>
          {right}
        </div>
        {children}
      </div>
    </section>
  );
}
