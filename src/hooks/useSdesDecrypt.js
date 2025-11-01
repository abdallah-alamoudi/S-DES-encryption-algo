import { useState, useCallback } from 'react';
import { decryptHexToString } from '../sdes/decrypt.js';

export default function useSdesDecrypt() {
  const [plaintext, setPlaintext] = useState('');
  const [error, setError] = useState('');
  const decryptNow = useCallback((hexCipher, key) => {
    setError('');
    setPlaintext('');
    try {
      const text = decryptHexToString(hexCipher, key);
      setPlaintext(text);
    } catch (e) {
      setError(e?.message ?? 'Decryption failed');
    }
  }, []);
  return { plaintext, error, decryptNow };
}
