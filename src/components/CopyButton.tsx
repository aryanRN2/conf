import { Check, Copy } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

interface CopyButtonProps {
  value: string;
  label: string;
  className?: string;
}

export function CopyButton({ value, label, className = '' }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = useCallback(async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.top = '0';
        textarea.style.left = '0';
        textarea.style.opacity = '0';
        textarea.style.pointerEvents = 'none';
        document.body.appendChild(textarea);
        textarea.focus({ preventScroll: true });
        textarea.select();
        ok = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        ok = false;
      }
    }

    if (!ok) return;
    setCopied(true);
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => setCopied(false), 1800);
  }, [value]);

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      className={`no-print liquid-glass-pill inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.8125rem] font-medium text-ink-secondary transition-all duration-200 hover:text-azure focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-azure pointer-coarse:min-h-11 sm:px-3 pointer-fine:min-h-0 ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-3 w-3 text-azure" strokeWidth={2} />
          <span className="text-azure">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" strokeWidth={1.75} />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
