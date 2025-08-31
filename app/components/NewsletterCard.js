'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation'; import TableOfContents from './TableOfContents';


export default function NewsletterCard() {
  const pathname = usePathname();
  const isBlogPost = pathname?.startsWith('/blog/');


  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  const submit = async (e) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setStatus('error');
    setStatus('loading');
    // Simulate subscribe
    setTimeout(() => setStatus('success'), 700);
  };

  if (!isBlogPost) return (
    <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-4">
      <div className="font-semibold">Subscribe to updates</div>
      <p className="text-sm text-white/80 mt-1">One email when new posts go live. No spam.</p>
      <form onSubmit={submit} className="mt-3 flex flex-col gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="flex-1 px-3 py-2 rounded-xl border border-white/20 bg-white/10 text-sm outline-none placeholder-white/50"
        />
        <button
          type="submit"
          disabled={status === 'loading' || status === 'success'}
          className="px-3 py-2 rounded-xl border border-white/20 bg-blue-500/50 hover:bg-blue-500/80 transition-all cursor-pointer text-sm"
        >
          {status === 'success' ? 'Subscribed' : status === 'loading' ? '...' : 'Subscribe'}
        </button>
      </form>
      {status === 'error' && <div className="text-xs text-red-300 mt-1">Please enter a valid email.</div>}
    </div>
  );

  return (null)
}
