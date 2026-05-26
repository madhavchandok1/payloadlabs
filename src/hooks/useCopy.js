import { useState, useCallback } from 'react';
import { copyToClipboard } from '../utils/copyToClipboard';

export function useCopy(resetDelay = 2000) {
  const [copied, setCopied] = useState(false);

  const copy = useCallback(
    async (text) => {
      const success = await copyToClipboard(text);
      if (success) {
        setCopied(true);
        setTimeout(() => setCopied(false), resetDelay);
      }
      return success;
    },
    [resetDelay]
  );

  return { copied, copy };
}
