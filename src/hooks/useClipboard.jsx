import { useState } from "react";

export default function useClipboard() {
  const [copied, setCopied] = useState(false);

  const copy = async (text) => {
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return { copy, copied };
}
