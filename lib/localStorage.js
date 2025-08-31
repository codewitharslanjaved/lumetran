'use client';

// Keys for localStorage
const LIKED_POSTS_KEY = 'lumetran_liked_posts';
const BOOKMARKED_POSTS_KEY = 'lumetran_bookmarked_posts';

// Utility functions for localStorage operations
export const localStorageUtils = {
  // Liked Posts
  getLikedPosts: () => {
    if (typeof window === 'undefined') return [];
    try {
      const liked = localStorage.getItem(LIKED_POSTS_KEY);
      return liked ? JSON.parse(liked) : [];
    } catch (error) {
      console.error('Error getting liked posts:', error);
      return [];
    }
  },

  addLikedPost: (postId) => {
    if (typeof window === 'undefined') return;
    try {
      const liked = localStorageUtils.getLikedPosts();
      if (!liked.includes(postId)) {
        liked.push(postId);
        localStorage.setItem(LIKED_POSTS_KEY, JSON.stringify(liked));
      }
    } catch (error) {
      console.error('Error adding liked post:', error);
    }
  },

  removeLikedPost: (postId) => {
    if (typeof window === 'undefined') return;
    try {
      const liked = localStorageUtils.getLikedPosts();
      const updated = liked.filter(id => id !== postId);
      localStorage.setItem(LIKED_POSTS_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Error removing liked post:', error);
    }
  },

  isPostLiked: (postId) => {
    const liked = localStorageUtils.getLikedPosts();
    return liked.includes(postId);
  },

  // Bookmarked Posts
  getBookmarkedPosts: () => {
    if (typeof window === 'undefined') return [];
    try {
      const bookmarked = localStorage.getItem(BOOKMARKED_POSTS_KEY);
      return bookmarked ? JSON.parse(bookmarked) : [];
    } catch (error) {
      console.error('Error getting bookmarked posts:', error);
      return [];
    }
  },

  addBookmarkedPost: (postId) => {
    if (typeof window === 'undefined') return;
    try {
      const bookmarked = localStorageUtils.getBookmarkedPosts();
      if (!bookmarked.includes(postId)) {
        bookmarked.push(postId);
        localStorage.setItem(BOOKMARKED_POSTS_KEY, JSON.stringify(bookmarked));
      }
    } catch (error) {
      console.error('Error adding bookmarked post:', error);
    }
  },

  removeBookmarkedPost: (postId) => {
    if (typeof window === 'undefined') return;
    try {
      const bookmarked = localStorageUtils.getBookmarkedPosts();
      const updated = bookmarked.filter(id => id !== postId);
      localStorage.setItem(BOOKMARKED_POSTS_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('Error removing bookmarked post:', error);
    }
  },

  isPostBookmarked: (postId) => {
    const bookmarked = localStorageUtils.getBookmarkedPosts();
    return bookmarked.includes(postId);
  },

  // Clear all data (useful for settings)
  clearAllData: () => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.removeItem(LIKED_POSTS_KEY);
      localStorage.removeItem(BOOKMARKED_POSTS_KEY);
    } catch (error) {
      console.error('Error clearing data:', error);
    }
  }
};
