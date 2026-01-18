import { useState, useEffect } from 'react';

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<Set<number>>(new Set());
  const [isLoaded, setIsLoaded] = useState(false);

  // Load bookmarks from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('blogBookmarks');
    if (stored) {
      setBookmarks(new Set(JSON.parse(stored)));
    }
    setIsLoaded(true);
  }, []);

  // Save bookmarks to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('blogBookmarks', JSON.stringify(Array.from(bookmarks)));
    }
  }, [bookmarks, isLoaded]);

  const toggleBookmark = (blogId: number) => {
    setBookmarks((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(blogId)) {
        newSet.delete(blogId);
      } else {
        newSet.add(blogId);
      }
      return newSet;
    });
  };

  const isBookmarked = (blogId: number) => bookmarks.has(blogId);

  return { bookmarks, toggleBookmark, isBookmarked };
}
