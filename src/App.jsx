import React, { useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import SectionCard from './components/SectionCard.jsx';
import { TextArea, Input } from './components/Field.jsx';
import KeyInput from './components/KeyInput.jsx';
import { HexOutput, TextOutput } from './components/OutputPanel.jsx';
import Toolbar from './components/Toolbar.jsx';
import Tabs from './components/Tabs.jsx';
import useClipboard from './hooks/useClipboard.js';
import useSdesEncrypt from './hooks/useSdesEncrypt.js';
import useSdesDecrypt from './hooks/useSdesDecrypt.js';
import { isValidKey } from './utils/validateKey.js';
import { sanitizeHex, isEvenLengthHex } from './utils/formatHex.js';
import './App.css';
export default function App() {
  const [activeTab, setActiveTab] = useState('encrypt');

  // Encrypt state
  const [pt, setPt] = useState('');
  const [keyEnc, setKeyEnc] = useState('');
  const keyEncValid = useMemo(() => isValidKey(keyEnc), [keyEnc]);
  const canEncrypt = useMemo(
    () => keyEncValid && pt.length > 0,
    [keyEncValid, pt],
  );
  const { cipherHex, error: encErr, encryptNow } = useSdesEncrypt();

  // Decrypt state
  const [hexIn, setHexIn] = useState('');
  const [keyDec, setKeyDec] = useState('');
  const keyDecValid = useMemo(() => isValidKey(keyDec), [keyDec]);
  const hexClean = useMemo(() => sanitizeHex(hexIn), [hexIn]);
  const hexOk = useMemo(
    () => hexClean.length > 0 && isEvenLengthHex(hexClean),
    [hexClean],
  );
  const canDecrypt = useMemo(() => keyDecValid && hexOk, [keyDecValid, hexOk]);
  const { plaintext, error: decErr, decryptNow } = useSdesDecrypt();

  const { copied: copiedHex, copy: copyHex } = useClipboard();
  const { copied: copiedText, copy: copyText } = useClipboard();

  // Handlers
  const doEncrypt = () => encryptNow(pt, keyEnc);
  const sampleEnc = () => {
    setPt('Hello, S-DES!');
    setKeyEnc('1010000010');
  };
  const resetEnc = () => {
    setPt('');
    setKeyEnc('');
  };

  const doDecrypt = () => decryptNow(hexClean, keyDec);
  const sampleDec = () => {
    setHexIn('48656c6c6f2c20532d44455321');
    setKeyDec('1010000010');
  };
  const resetDec = () => {
    setHexIn('');
    setKeyDec('');
  };
  return (
    <div className='min-h-screen w-full bg-gradient-to-br from-[#212121] via-[#212121] to-[#3c413f] text-slate-100'>
      <Header />

      <main className='max-w-4xl mx-auto px-6 pb-24 space-y-6'>
        {/* Tabs */}
        <div className='flex items-center justify-between'>
          <Tabs active={activeTab} onChange={setActiveTab} />
        </div>

        {activeTab === 'encrypt' ? (
          <>
            <SectionCard
              title='Encrypt'
              subtitle='Provide plaintext and a 10‑bit key (0/1). Output is hex bytes.'
            >
              <div className='grid gap-6'>
                <div>
                  <label className='block text-sm font-medium text-slate-200 mb-2'>
                    Plaintext
                  </label>
                  <TextArea
                    value={pt}
                    onChange={setPt}
                    placeholder='Type your message…'
                    rows={3}
                  />
                </div>
                <KeyInput value={keyEnc} onChange={setKeyEnc} />
                {encErr && (
                  <div className='rounded-lg border border-rose-400/40 bg-rose-500/10 text-rose-200 px-4 py-3'>
                    <strong className='font-semibold'>Error:</strong> {encErr}
                  </div>
                )}
                <Toolbar
                  onPrimary={doEncrypt}
                  primaryLabel='Encrypt'
                  onSecondary={sampleEnc}
                  onTertiary={resetEnc}
                  disabled={!canEncrypt}
                />
              </div>
            </SectionCard>

            <SectionCard title='Cipher' subtitle='Hex-encoded cipher bytes'>
              <HexOutput hex={cipherHex} onCopy={() => copyHex(cipherHex)} />
              {copiedHex && (
                <p className='mt-2 text-emerald-300 text-sm'>Copied!</p>
              )}
            </SectionCard>
          </>
        ) : (
          <>
            <SectionCard
              title='Decrypt'
              subtitle='Paste hex ciphertext and provide the 10‑bit key.'
            >
              <div className='grid gap-6'>
                <div>
                  <label className='block text-sm font-medium text-slate-200 mb-2'>
                    Cipher text (hex)
                  </label>
                  <Input
                    value={hexIn}
                    onChange={setHexIn}
                    placeholder='e.g. 48656c6c6f2c20532d44455321'
                    spellCheck={false}
                    autoComplete='off'
                    className='font-mono'
                  />
                  {!hexOk && hexIn.length > 0 && (
                    <p className='mt-2 text-sm text-amber-300'>
                      Must be valid hex (even length).
                    </p>
                  )}
                </div>
                <KeyInput value={keyDec} onChange={setKeyDec} />
                {decErr && (
                  <div className='rounded-lg border border-rose-400/40 bg-rose-500/10 text-rose-200 px-4 py-3'>
                    <strong className='font-semibold'>Error:</strong> {decErr}
                  </div>
                )}
                <Toolbar
                  onPrimary={doDecrypt}
                  primaryLabel='Decrypt'
                  onSecondary={sampleDec}
                  onTertiary={resetDec}
                  disabled={!canDecrypt}
                />
              </div>
            </SectionCard>

            <SectionCard
              title='Plaintext'
              subtitle='Recovered UTF‑8 text from the cipher.'
            >
              <TextOutput text={plaintext} onCopy={() => copyText(plaintext)} />
              {copiedText && (
                <p className='mt-2 text-emerald-300 text-sm'>Copied!</p>
              )}
            </SectionCard>
          </>
        )}
      </main>
    </div>
  );
}
