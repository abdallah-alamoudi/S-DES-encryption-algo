export default function Header() {
  return (
    <header className='max-w-4xl mx-auto pt-14 pb-6 px-6'>
      <h1 className='text-3xl sm:text-4xl font-bold tracking-tight'>
        S‑DES Playground
      </h1>
      <p className='text-slate-300 mt-2'>
        Encrypt any plaintext with a 10‑bit key (0/1). Output is hex bytes.
      </p>
    </header>
  );
}
