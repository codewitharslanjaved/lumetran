'use client';

import { useEffect, useState } from 'react';

export default function TableOfContents({ containerSelector = 'article' }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const container = document.querySelector(containerSelector);
    if (!container) return;
    const headings = Array.from(container.querySelectorAll('h2, h3'));
    const mapped = headings.map((h) => {
      if (!h.id) {
        h.id = h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      }
      return { id: h.id, text: h.textContent, level: h.tagName.toLowerCase() };
    });
    setItems(mapped);
  }, [containerSelector]);

  if (items.length === 0) return null;

  return (
    <nav className="sticky top-24 p-3 rounded-2xl border border-white/20 bg-white/5 backdrop-blur-xl">
      <div className="text-xs uppercase tracking-wider text-white/60 mb-2">On this page</div>
      <ul className="space-y-1 text-sm">
        {items.map((it) => (
          <li key={it.id} className={it.level === 'h3' ? 'pl-3' : ''}>
            <a href={`#${it.id}`} className="text-white hover:text-white/80 transition-all">
              {it.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
