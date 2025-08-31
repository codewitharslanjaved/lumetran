'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation'; import TableOfContents from './TableOfContents';


export default function AuthorCard() {
  const pathname = usePathname();
  const isBlogPost = pathname?.startsWith('/blog/');


  if (!isBlogPost) return (
    <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-4">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/30">
          <img src="/User.jpeg" alt="Author" className="w-full h-full object-cover" />
        </div>
        <div>
          <div className="font-semibold">Arslan Javed</div>
          <div className="text-sm text-white/70">@codewitharslan</div>
        </div>
      </div>
      <p className="mt-3 text-sm font-semibold text-white-400/80">Full-stack developer building LumeTran. Writing about React, Next.js, and product-minded engineering.</p>
      <div className="mt-3 flex items-center justify-between">
        <div className='flex items-center justify-center gap-1'> 
        <a href="https://codewitharslan.vercel.app" target="_blank" rel="noreferrer" className="px-3 py-2 rounded-full bg-blue-500/80 hover:bg-blue-500/70 flex items-center justify-center gap-1 border border-white/20 transition-all duration-200 text-sm">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <path d="M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L10 5" />
            <path d="M14 11a5 5 0 0 0-7.07 0L4.81 13.12a5 5 0 0 0 7.07 7.07L14 19" />
          </svg>
          <span>Portfolio</span>
        </a>
        <a href="https://github.com/codewitharslanjaved" target="_blank" rel="noreferrer" className="px-3  py-2 rounded-full bg-black/80 hover:bg-black/70 flex items-center justify-center gap-1 border border-white/20 transition-all duration-200 text-sm">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="injected-svg w-4 h-4" data-src="https://cdn.hugeicons.com/icons/github-stroke-standard.svg?v=2.0" xmlnsXlink="http://www.w3.org/1999/xlink" role="img" color="#ffffff">
            <path d="M2 17.0234C3.63025 20.416 6.29407 21.6289 9.5 20.7444" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            <path d="M9.99741 22.0234V18.5955C10.0002 17.5234 10.5002 16.5234 10.5002 16.5234C6.91613 15.3634 5 13.0234 5 10.0234C5 8.02344 5.5 7.02344 6.2871 6.05653C5.50019 4.02344 6.50019 2.02344 6.50019 2.02344C8.00019 2.02344 9.35877 2.55722 10.5 3.52344C12.0892 2.72882 14.9108 2.72882 16.5 3.52344C17.6412 2.55722 19 2.02344 20.5 2.02344C20.5 2.02344 21.5 4.02344 20.7131 6.05653C21.5002 7.02344 22.0002 8.02344 22.0002 10.0234C22.0002 13.0234 20.0841 15.3634 16.5 16.5234C16.5 16.5234 17 17.5234 17.0028 18.5955V22.0234" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
          </svg>
          <span>Github</span>
        </a>
        </div>
        <a href="x.com/ArslanCodey" target='_blank' className="bg-black p-1 rounded flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="injected-svg w-5 h-5" data-src="https://cdn.hugeicons.com/icons/new-twitter-stroke-standard.svg?v=2.0" xmlnsXlink="http://www.w3.org/1999/xlink" role="img" color="#ffffff">
            <path d="M3 21L10.5484 13.4516M21 3L13.4516 10.5484M13.4516 10.5484L8 3H3L10.5484 13.4516M13.4516 10.5484L21 21H16L10.5484 13.4516" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
          </svg>
        </a>
      </div>


    </div>
  );

  return null;
}
