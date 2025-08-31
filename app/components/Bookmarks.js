'use client';

import { useState, useEffect } from 'react';
import { localStorageUtils } from '../../lib/localStorage';
import PostCard from './PostCard';
import Link from 'next/link';

export default function BookmarksClient({ allPosts }) {
  const [bookmarkedPosts, setBookmarkedPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBookmarkedPosts = () => {
      try {
        const bookmarkedPostIds = localStorageUtils.getBookmarkedPosts();
        const filteredPosts = allPosts.filter(post => bookmarkedPostIds.includes(post.id));
        setBookmarkedPosts(filteredPosts);
      } catch (error) {
        console.error('Error loading bookmarked posts:', error);
        setBookmarkedPosts([]);
      } finally {
        setLoading(false);
      }
    };

    loadBookmarkedPosts();
  }, [allPosts]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white/60">Loading bookmarked posts...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <header className="z-20 -mx-4 px-4 py-6 border-white/40 rounded-t-3xl">
        <div className="flex items-center gap-3">
          <div className="flex-1 flex justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-white mb-2">Bookmarked Posts</h1>
              <p className="text-white/60 text-sm">
                {bookmarkedPosts.length} {bookmarkedPosts.length === 1 ? 'post' : 'posts'} saved for later
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="space-y-8 pt-4">
        {bookmarkedPosts.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/10 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-white/40">
                <path d="M4 17.9808V9.70753C4 6.07416 4 4.25748 5.17157 3.12874C6.34315 2 8.22876 2 12 2C15.7712 2 17.6569 2 18.8284 3.12874C20 4.25748 20 6.07416 20 9.70753V17.9808C20 20.2867 20 21.4396 19.2272 21.8523C17.7305 22.6514 14.9232 19.9852 13.59 19.1824C12.8168 18.7168 12.4302 18.484 12 18.484C11.5698 18.484 11.1832 18.7168 10.41 19.1824C9.0768 19.9852 6.26947 22.6514 4.77285 21.8523C4 21.4396 4 20.2867 4 17.9808Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M4 7H20" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No bookmarked posts yet</h3>
            <p className="text-white/60 mb-6">Save posts to read later by clicking the bookmark icon.</p>
            <Link 
              href="/"
              className="inline-flex items-center px-6 py-3 rounded-full bg-blue-500/20 border border-blue-400/30 text-white font-medium hover:bg-blue-500/30 transition-all"
            >
              Explore Posts →
            </Link>
          </div>
        ) : (
          bookmarkedPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))
        )}
      </div>
    </>
  );
}
