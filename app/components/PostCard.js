'use client';

import Link from "next/link";
import { useState, useEffect } from "react";
import { localStorageUtils } from "../../lib/localStorage";

export default function PostCard({ post }) {
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [likeCount, setLikeCount] = useState(24); // Demo count
  const [mounted, setMounted] = useState(false);

  // Handle hydration
  useEffect(() => {
    setMounted(true);
    setIsLiked(localStorageUtils.isPostLiked(post.id));
    setIsBookmarked(localStorageUtils.isPostBookmarked(post.id));
  }, [post.id]);

  const handleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isLiked) {
      localStorageUtils.removeLikedPost(post.id);
      setLikeCount(prev => prev - 1);
    } else {
      localStorageUtils.addLikedPost(post.id);
      setLikeCount(prev => prev + 1);
    }
    setIsLiked(!isLiked);
  };

  const handleBookmark = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isBookmarked) {
      localStorageUtils.removeBookmarkedPost(post.id);
    } else {
      localStorageUtils.addBookmarkedPost(post.id);
    }
    setIsBookmarked(!isBookmarked);
  };

  if (!mounted) {
    // Return skeleton or basic version during SSR
    return (
      <div className="transition-all flex items-start justify-center px-12 gap-2">
        <div className="w-12 h-12 rounded-full bg-white/10 animate-pulse"></div>
        <div className="flex flex-col items-start w-full justify-center">
          <div className="w-full h-20 bg-white/10 rounded animate-pulse"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="transition-all flex items-start justify-center px-12 max-[505px]:px-1 gap-2">
      {/* Post Header */}
      <img
        src={post.avatar}
        alt={post.author}
        className="w-12 h-12 rounded-full border border-white/20"
      />
      <div className="flex flex-col items-start w-full justify-center">
        <div className="flex items-center gap-3 w-full mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-semibold">{post.author}</span>
              <span className="text-sm opacity-60">@{post.author.toLowerCase().replace(' ', '')}</span>
              <span className="text-sm opacity-60">·</span>
              <span className="text-sm opacity-60">{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-1 py-0.5 rounded bg-white/20 border border-white/15 text-[10px] uppercase tracking-wider">
                {post.category}
              </span>
              <span className="text-xs opacity-60">{post.readingTime}</span>
            </div>
          </div>
        </div>

        {/* Post Content */}
        <div className="w-full relative">
          <h2 className="text-xl max-[600px]:text-lg font-bold mb-2 transition-colors cursor-pointer">
            {post.title}
          </h2>
          <p className="opacity-90 max-[600px]:text-sm mb-3">{post.excerpt}</p>

          {/* Post Image */}
          {post.image && (
            <div className="relative cursor-pointer overflow-hidden rounded-2xl mb-3 border border-white/20">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-80 max-[600px]:h-40 object-cover object-center hover:scale-105 transition-transform duration-300"
              />
            </div>
          )}

          {/* Tags */}
          <div className="flex gap-2 flex-wrap">
            {post.tags?.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 rounded-full bg-white/15 border border-white/15 text-xs opacity-80 hover:bg-white/25 transition-all cursor-pointer"
              >
                #{tag}
              </span>
            ))}
                    <Link
            href={`/blog/${post.slug}`}
            className="px-4 mx-auto w-full py-2 min-[600px]:hidden text-center rounded-full bg-blue-500/50 border border-blue-400/30 text-blue-100 text-base font-medium hover:bg-blue-500/30 transition-all"
          >
            Read More →
          </Link>
          </div>

  
        </div>

        {/* Post Actions */}
        <div className="flex max-[600px]:flex-col max-[600px]:gap-2 items-center justify-between w-full mt-3 pt-2 border-t border-white/20">
          <div className="flex items-center max-[600px]:justify-between max-[600px]:w-full gap-6">
            <button className="flex items-center gap-2 text-sm">
              <div className="hover:bg-white/10 rounded-full p-[5px] flex items-center justify-center transition-all cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="injected-svg" role="img" color="#ffffff">
                  <path d="M2 10.5C2 5.5 6 3 12 3C18 3 22 5.5 22 10.5C22 15.5 18 18 12 18V21C12 21 2 18 2 10.5Z" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                  <path d="M8 8.5H16M8 12.5H12" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </div>
              <span>12</span>
            </button>

            <button
              onClick={handleLike}
              className={`flex items-center gap-2 text-sm transition-all duration-300 ${isLiked
                  ? 'text-pink-500 opacity-100 scale-105'
                  : 'text-white opacity-80 hover:opacity-100 hover:scale-105'
                }`}
            >
              <div className={`rounded-full p-[5px] flex items-center justify-center transition-all duration-300 cursor-pointer ${isLiked
                  ? 'hover:bg-pink-500/20 bg-pink-500/10'
                  : 'hover:bg-white/10'
                }`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="injected-svg transition-all duration-300" role="img">
                  <path
                    d="M10.4107 19.9677C7.58942 17.858 2 13.0348 2 8.69444C2 5.82563 4.10526 3.5 7 3.5C8.5 3.5 10 4 12 6C14 4 15.5 3.5 17 3.5C19.8947 3.5 22 5.82563 22 8.69444C22 13.0348 16.4106 17.858 13.5893 19.9677C12.6399 20.6776 11.3601 20.6776 10.4107 19.9677Z"
                    stroke={isLiked ? "#ec4899" : "#ffffff"}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill={isLiked ? "#ec4899" : "none"}
                    className="transition-all duration-300"
                  />
                </svg>
              </div>
              <span className="font-medium">{likeCount}</span>
            </button>

            <button
              onClick={handleBookmark}
              className={`flex items-center gap-2 text-sm transition-all duration-300 ${isBookmarked
                  ? 'text-blue-500 opacity-100 scale-105'
                  : 'text-white opacity-80 hover:opacity-100 hover:scale-105'
                }`}
            >
              <div className={`rounded-full p-[5px] flex items-center justify-center transition-all duration-300 cursor-pointer ${isBookmarked
                  ? 'hover:bg-blue-500/20 bg-blue-500/10'
                  : 'hover:bg-white/10'
                }`}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="injected-svg transition-all duration-300" role="img">
                  <path
                    d="M4 17.9808V9.70753C4 6.07416 4 4.25748 5.17157 3.12874C6.34315 2 8.22876 2 12 2C15.7712 2 17.6569 2 18.8284 3.12874C20 4.25748 20 6.07416 20 9.70753V17.9808C20 20.2867 20 21.4396 19.2272 21.8523C17.7305 22.6514 14.9232 19.9852 13.59 19.1824C12.8168 18.7168 12.4302 18.484 12 18.484C11.5698 18.484 11.1832 18.7168 10.41 19.1824C9.0768 19.9852 6.26947 22.6514 4.77285 21.8523C4 21.4396 4 20.2867 4 17.9808Z"
                    stroke={isBookmarked ? "#3b82f6" : "#ffffff"}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill={isBookmarked ? "#3b82f6" : "none"}
                    fillOpacity={isBookmarked ? "0.8" : "0"}
                    className="transition-all duration-300"
                  />
                  <path d="M4 7H20" stroke={isBookmarked ? "#3b82f6" : "#ffffff"} strokeWidth="2" className="transition-all duration-300"></path>
                </svg>
              </div>
            </button>
          </div>

          <Link
            href={`/blog/${post.slug}`}
            className="px-4 py-2 max-[600px]:hidden text-center rounded-full bg-blue-500/50 border border-blue-400/30 text-blue-100 text-sm font-medium hover:bg-blue-500/30 transition-all"
          >
            Read More →
          </Link>
        </div>
      </div>
    </div>
  );
}
