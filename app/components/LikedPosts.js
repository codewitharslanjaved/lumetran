'use client';

import { useState, useEffect } from 'react';
import { localStorageUtils } from '../../lib/localStorage';
import PostCard from './PostCard';
import Link from 'next/link';

export default function LikedPostsClient({ allPosts }) {
  const [likedPosts, setLikedPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLikedPosts = () => {
      try {
        const likedPostIds = localStorageUtils.getLikedPosts();
        const filteredPosts = allPosts.filter(post => likedPostIds.includes(post.id));
        setLikedPosts(filteredPosts);
      } catch (error) {
        console.error('Error loading liked posts:', error);
        setLikedPosts([]);
      } finally {
        setLoading(false);
      }
    };

    loadLikedPosts();
  }, [allPosts]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white/60">Loading liked posts...</p>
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
              <h1 className="text-2xl font-bold text-white mb-2">Liked Posts</h1>
              <p className="text-white/60 text-sm">
                {likedPosts.length} {likedPosts.length === 1 ? 'post' : 'posts'} you've liked
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="space-y-8 pt-4">
        {likedPosts.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/10 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-white/40">
                <path d="M10.4107 19.9677C7.58942 17.858 2 13.0348 2 8.69444C2 5.82563 4.10526 3.5 7 3.5C8.5 3.5 10 4 12 6C14 4 15.5 3.5 17 3.5C19.8947 3.5 22 5.82563 22 8.69444C22 13.0348 16.4106 17.858 13.5893 19.9677C12.6399 20.6776 11.3601 20.6776 10.4107 19.9677Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No liked posts yet</h3>
            <p className="text-white/60 mb-6">Start exploring and like posts to see them here.</p>
            <Link 
              href="/"
              className="inline-flex items-center px-6 py-3 rounded-full bg-blue-500/20 border border-blue-400/30 text-white font-medium hover:bg-blue-500/30 transition-all"
            >
              Explore Posts →
            </Link>
          </div>
        ) : (
          likedPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))
        )}
      </div>
    </>
  );
}
