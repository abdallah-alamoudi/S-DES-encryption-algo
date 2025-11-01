import { useState, useCallback } from 'react';
import { encryptStringToHex } from '../sdes/encrypt.js';

export default function useSdesEncrypt() {
  const [cipherHex, setCipherHex] = useState('');
  const [error, setError] = useState('');
  const encryptNow = useCallback((plaintext, key) => {
    setError('');
    setCipherHex('');
    try {
      const hex = encryptStringToHex(plaintext, key);
      setCipherHex(hex.toUpperCase());
    } catch (e) {
      setError(e?.message ?? 'Encryption failed');
    }
  }, []);
  return { cipherHex, error, encryptNow };
}
