import { useState } from 'react';

export default function useClipboard(timeout = 1000) {
  const [copied, setCopied] = useState(false);
  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), timeout);
    } catch (_) {}
  };
  return { copied, copy };
}
