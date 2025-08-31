'use client';

import { useState } from 'react';

export default function CodeBlock({ children, className = '' }) {
  const [copied, setCopied] = useState(false);
  const language = (className || '').replace('language-', '').trim();

  const text = typeof children === 'string' ? children : Array.isArray(children) ? children.join('') : '';

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch (e) {
      console.error('Copy failed', e);
    }
  };

  return (
    <div className="relative group">
      <pre className="overflow-x-auto rounded-xl border border-white/15 bg-[#0b0f1a]/70 backdrop-blur-md">
        <code className={className}>
          {children}
        </code>
      </pre>
      <button
        type="button"
        onClick={copy}
        className="absolute top-2 right-2 px-2.5 py-1.5 rounded-md text-xs font-medium border border-white/15 bg-white/10 text-white/80 hover:bg-white/15 transition-colors"
        aria-label="Copy code"
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
      {language && (
        <span className="absolute bottom-2 right-2 text-[10px] px-1.5 py-0.5 rounded bg-white/10 border border-white/15 text-white/70">
          {language}
        </span>
      )}
    </div>
  );
}
