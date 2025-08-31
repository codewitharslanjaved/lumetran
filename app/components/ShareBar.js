'use client';

export default function ShareBar({ title }) {
  const url = typeof window !== 'undefined' ? window.location.href : '';

  const shareX = () => {
    const text = encodeURIComponent(`${title} — `);
    const u = encodeURIComponent(url);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${u}`, '_blank');
  };

  const shareLinkedIn = () => {
    const u = encodeURIComponent(url);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${u}`, '_blank');
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      alert('Link copied to clipboard');
    } catch (e) {
      console.error('Copy failed', e);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button onClick={copyLink} className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white/80 hover:bg-white/15 text-sm">Copy Link</button>
      <button onClick={shareX} className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white/80 hover:bg-white/15 text-sm">Share on X</button>
      <button onClick={shareLinkedIn} className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white/80 hover:bg-white/15 text-sm">LinkedIn</button>
    </div>
  );
}
