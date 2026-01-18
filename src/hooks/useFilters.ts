import { useMemo } from 'react';
import { Blog } from '../types/blog';

export function useFilteredBlogs(
  blogs: Blog[],
  searchQuery: string,
  selectedCategory: string,
  sortBy: 'latest' | 'oldest' | 'alphabetical'
) {
  return useMemo(() => {
    let filtered = blogs;

    // Filter by search (debounced input handled in component)
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (b) =>
          b.title.toLowerCase().includes(query) ||
          b.excerpt.toLowerCase().includes(query) ||
          b.author.toLowerCase().includes(query)
      );
    }

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter((b) => b.category === selectedCategory);
    }

    // Sort
    const sorted = [...filtered];
    switch (sortBy) {
      case 'latest':
        sorted.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case 'oldest':
        sorted.sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
        break;
      case 'alphabetical':
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
    }

    return sorted;
  }, [blogs, searchQuery, selectedCategory, sortBy]);
}

export function useCategories(blogs: Blog[]) {
  return useMemo(() => {
    const categories = new Set(blogs.map((b) => b.category));
    return ['All', ...Array.from(categories)];
  }, [blogs]);
}
