'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import TableOfContents from './TableOfContents';

export default function RightRailTOC() {
  const pathname = usePathname();
  const isBlogPost = pathname?.startsWith('/blog/');
  const storageKey = 'lumetran_toc_open';
  const [open, setOpen] = useState(true);

  useEffect(() => {
    // Restore persisted state
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved !== null) setOpen(saved === '1');
    } catch {}
  }, []);

  useEffect(() => {
    // Persist state
    try {
      localStorage.setItem(storageKey, open ? '1' : '0');
    } catch {}
  }, [open]);

  if (!isBlogPost) return null;

  return (
    <aside className="hidden lg:flex w-full items-center justify-center">
      <div className=" w-full">
        {/* Header with toggle */}
        <div className="mb-2 flex items-center justify-between px-2 text-xs uppercase tracking-wider text-white/70">
          <span>Table of contents</span>
          <button
            onClick={() => setOpen((v) => !v)}
            className="px-2 py-1 rounded-md border cursor-pointer border-white/15 bg-white/10 hover:bg-white/15 text-[11px]"
          >
            {open ? 'Hide' : 'Show'}
          </button>
        </div>

        {/* Body (collapsible) */}
        <div className={`transition-all duration-200 ${open ? 'opacity-100 max-h-[70vh]' : 'opacity-0 max-h-0 overflow-hidden'}`}>
          <TableOfContents containerSelector="article" />
        </div>

        {/* Collapsed floating tab */}
        {!open && (
          <button
            onClick={() => setOpen(true)}
            className="mt-2 w-full px-3 py-2 backdrop-blur-xl rounded-2xl border border-white/20 bg-white/5 hover:bg-white/10 text-sm"
          >
            Show Table of Contents
          </button>
        )}
      </div>
    </aside>
  );
}
