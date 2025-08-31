'use client';

import { useMemo, useState } from 'react';
import PostCard from './PostCard';

export default function ExploreClient({ allPosts }) {
  const [query, setQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('date_desc');

  const allTags = useMemo(() => {
    const set = new Set();
    allPosts.forEach(p => (p.tags || []).forEach(t => set.add(t)));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [allPosts]);

  const allCategories = useMemo(() => {
    const set = new Set(allPosts.map(p => p.category || 'General'));
    return ['all', ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [allPosts]);

  const toggleTag = (tag) => {
    setSelectedTags(prev => (
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    ));
  };

  const filtered = useMemo(() => {
    let list = [...allPosts];

    // Search
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(p => (
        (p.title || '').toLowerCase().includes(q) ||
        (p.excerpt || '').toLowerCase().includes(q) ||
        (p.author || '').toLowerCase().includes(q) ||
        (p.tags || []).some(t => t.toLowerCase().includes(q))
      ));
    }

    // Category
    if (category !== 'all') {
      list = list.filter(p => (p.category || 'General') === category);
    }

    // Tags (match any selected tag)
    if (selectedTags.length > 0) {
      list = list.filter(p => (p.tags || []).some(t => selectedTags.includes(t)));
    }

    // Sort
    list.sort((a, b) => {
      if (sortBy === 'date_desc') return new Date(b.date) - new Date(a.date);
      if (sortBy === 'date_asc') return new Date(a.date) - new Date(b.date);
      // Fallback to title
      return (a.title || '').localeCompare(b.title || '');
    });

    return list;
  }, [allPosts, query, selectedTags, category, sortBy]);

  return (
    <>
      {/* Controls */}
      <div className="-mx-4 px-4">
        <div className="rounded-2xl p-3">
          <div className="flex items-center gap-3 max-[600px]:flex-col max-[600px]:items-stretch">
            <div className="flex-1 relative">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title, tag, author..."
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
            </div>
            <div className="flex items-center gap-2 max-[600px]:justify-between max-[600px]:w-full">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="px-3 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none"
                title="Category"
              >
                {allCategories.map(c => (
                  <option key={c} value={c} className="bg-[#0b0f1a]">{c}</option>
                ))}
              </select>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none"
                title="Sort"
              >
                <option value="date_desc" className="bg-[#0b0f1a]">Newest</option>
                <option value="date_asc" className="bg-[#0b0f1a]">Oldest</option>
              </select>
            </div>
          </div>

          {/* Tags */}
          {allTags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {allTags.map(tag => {
                const active = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1 rounded-full text-sm transition-all border ${active ? 'bg-blue-500/20 border-blue-400/40 text-blue-100' : 'bg-white/10 border-white/20 text-white/80 hover:text-white'}`}
                  >
                    #{tag}
                  </button>
                );
              })}
              {selectedTags.length > 0 && (
                <button
                  onClick={() => setSelectedTags([])}
                  className="px-3 py-1 rounded-full text-sm bg-white/10 border border-white/20 text-white/80 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="space-y-8 pt-4">
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/10 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-white/40">
                <path d="M15 15L16.5 16.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16.9333 19.0252C16.3556 18.4475 16.3556 17.5109 16.9333 16.9333C17.5109 16.3556 18.4475 16.3556 19.0252 16.9333L21.0667 18.9748C21.6444 19.5525 21.6444 20.4891 21.0667 21.0667C20.4891 21.6444 19.5525 21.6444 18.9748 21.0667L16.9333 19.0252Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16.5 9.5C16.5 5.63401 13.366 2.5 9.5 2.5C5.63401 2.5 2.5 5.63401 2.5 9.5C2.5 13.366 5.63401 16.5 9.5 16.5C13.366 16.5 16.5 13.366 16.5 9.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No posts found</h3>
            <p className="text-white/60 mb-6">Try adjusting your search or filters.</p>
          </div>
        ) : (
          filtered.map((post) => (
            <PostCard key={post.id} post={post} />
          ))
        )}
      </div>
    </>
  );
}
