'use client';

import { useEffect } from 'react';

export default function ProfileClient({ allPosts }) {
  // Reserved for future client-side effects if needed
  useEffect(() => { }, []);

  return (
    <>
      {/* Profile header */}
      <header className="z-20 -mx-4 px-4 pt-4 pb-6 border-white/40 rounded-t-3xl">
        {/* Cover */}
        <div
          className="w-full h-60 rounded-2xl border border-white/20"
          style={{
            backgroundImage: "url('/background.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'top',
          }}
        ></div>

        {/* Header row */}
        <div className="flex items-center gap-4 -mt-12 px-1">
          <div className="w-28 h-28 min-w-28 rounded-3xl overflow-hidden border-2 border-white/60 bg-white/10">
            <img src="/User.jpeg" alt="Profile" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 mt-12">
            <h1 className="text-2xl font-bold text-white">Arslan Javed</h1>
            <p className="text-white/60 text-sm">@codewitharslan • Building LumeTran</p>
          </div>
          <div className="hidden min-[600px]:flex mt-12 items-center gap-2">
            <a href="mailto:arslanjaved1414@gmail.com" className="px-6 py-2 rounded-full backdrop-blur-lg bg-white/10 border border-white/20 text-white/90 hover:bg-white/15 transition-all">Contact</a>
            <a href="https://codewitharslan.vercel.app" target="_blank" rel="noreferrer" className="px-6 py-2 rounded-full backdrop-blur-lg bg-blue-500/50 border border-blue-400/30 text-white hover:bg-blue-500/20 transition-all">Portfolio</a>
          </div>
        </div>
        <p className="mt-3 text-white/80 max-[600px]:text-sm px-1">
          <span className='block'>Hi i am Arslan Javed a (14 years old) Full Stack Developer.</span>
          A passionate young developer skilled in frontend and backend technologies like React, Next.js, Node.js, and MongoDB. Loves building creative, user-friendly web apps and constantly exploring new ways to grow as a developer.        </p>
      </header>

      {/* About Me */}
      <section className="-mx-4 px-4">
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-4">
          <div className="mt-4 grid grid-cols-1 min-[520px]:grid-cols-2 gap-3">
            <InfoRow icon={
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                <path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7Z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
            } label="Based in" value="Lahore, PK" />

            <InfoLink icon={
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                <path d="M10 13a5 5 0 0 0 7.07 0l2.12-2.12a5 5 0 0 0-7.07-7.07L10 5" />
                <path d="M14 11a5 5 0 0 0-7.07 0L4.81 13.12a5 5 0 0 0 7.07 7.07L14 19" />
              </svg>
            } label="Portfolio" href="https://codewitharslan.vercel.app" value="codewitharslan.vercel.app" />

            <InfoLink icon={
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="injected-svg w-5 h-5" data-src="https://cdn.hugeicons.com/icons/github-stroke-standard.svg?v=2.0" xmlnsXlink="http://www.w3.org/1999/xlink" role="img" color="#ffffff">
                <path d="M2 17.0234C3.63025 20.416 6.29407 21.6289 9.5 20.7444" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                <path d="M9.99741 22.0234V18.5955C10.0002 17.5234 10.5002 16.5234 10.5002 16.5234C6.91613 15.3634 5 13.0234 5 10.0234C5 8.02344 5.5 7.02344 6.2871 6.05653C5.50019 4.02344 6.50019 2.02344 6.50019 2.02344C8.00019 2.02344 9.35877 2.55722 10.5 3.52344C12.0892 2.72882 14.9108 2.72882 16.5 3.52344C17.6412 2.55722 19 2.02344 20.5 2.02344C20.5 2.02344 21.5 4.02344 20.7131 6.05653C21.5002 7.02344 22.0002 8.02344 22.0002 10.0234C22.0002 13.0234 20.0841 15.3634 16.5 16.5234C16.5 16.5234 17 17.5234 17.0028 18.5955V22.0234" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
            } label="GitHub" href="https://github.com/codewitharslanjaved" value="github.com/codewitharslanjaved" />

            <InfoLink icon={
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="injected-svg w-5 h-5" data-src="https://cdn.hugeicons.com/icons/new-twitter-stroke-standard.svg?v=2.0" xmlnsXlink="http://www.w3.org/1999/xlink" role="img" color="#ffffff">
                <path d="M3 21L10.5484 13.4516M21 3L13.4516 10.5484M13.4516 10.5484L8 3H3L10.5484 13.4516M13.4516 10.5484L21 21H16L10.5484 13.4516" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
            } label="X" href="https://x.com/ArslanCodey" value="x.com/ArslanCodey" />

            <InfoLink icon={
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                <path d="M4 4h16v16H4z" opacity="0" />
                <path d="M4 8l8 5 8-5" />
                <rect x="4" y="4" width="16" height="16" rx="2" />
              </svg>
            } label="Email" href="mailto:arslanjaved1414@gmail.com" value="arslanjaved1414@gmail.com" />
          </div>

        </div>
      </section>

      {/* Removed posts/liked/bookmarks list per request */}
    </>
  );
}

// Stat helper retained if needed later
function Stat({ label, value }) {
  return (
    <div className="text-center px-4 py-2 rounded-xl bg-white/5 border border-white/15">
      <div className="text-xl font-semibold text-white">{value}</div>
      <div className="text-xs text-white/60">{label}</div>
    </div>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-white/5 border border-white/15 px-3 py-2">
      <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-white/80">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs text-white/60">{label}</div>
        <div className="text-white truncate">{value}</div>
      </div>
    </div>
  );
}

function InfoLink({ icon, label, href, value }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-3 rounded-xl bg-white/5 border border-white/15 px-3 py-2 hover:bg-white/10 transition-colors"
    >
      <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-white/80 group-hover:text-white">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs text-white/60">{label}</div>
        <div className="text-white truncate underline/0 group-hover:underline">{value}</div>
      </div>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-white/60">
        <path d="M7 17 17 7" />
        <path d="M8 7h9v9" />
      </svg>
    </a>
  );
}
