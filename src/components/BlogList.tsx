import { Input } from './ui/input';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Skeleton } from './ui/skeleton';
import { formatDate } from '../lib/utils';
import { Blog } from '../types/blog';
import { Search, Heart, Bookmark } from 'lucide-react';

interface BlogListProps {
  blogs: Blog[];
  selectedId: number | null;
  isLoading: boolean;
  onSelect: (id: number) => void;
  onEdit: (blog: Blog) => void;
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  sortBy: 'latest' | 'oldest' | 'alphabetical';
  onSortChange: (sort: 'latest' | 'oldest' | 'alphabetical') => void;
  searchValue: string;
  onSearchChange: (value: string) => void;
  bookmarkedOnly?: boolean;
  onBookmarkedOnlyChange?: (value: boolean) => void;
  isBookmarked?: (id: number) => boolean;
  onBookmarkToggle?: (id: number) => void;
}

export function BlogList({
  blogs,
  selectedId,
  isLoading,
  onSelect,
  categories,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  searchValue,
  onSearchChange,
  bookmarkedOnly = false,
  onBookmarkedOnlyChange,
  isBookmarked,
  onBookmarkToggle,
}: BlogListProps) {
  return (
    <div className="space-y-8">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-3.5 h-4 w-4 text-slate-400 pointer-events-none" />
        <Input
          placeholder="Search articles..."
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10 bg-slate-50 border-slate-200 focus:border-slate-400 focus:bg-white transition-colors rounded-lg text-sm font-medium"
        />
      </div>

      {/* Sort */}
      <div>
        <p className="mb-3 text-xs font-bold text-slate-700 uppercase tracking-wider">Sort</p>
        <div className="flex gap-2">
          {(['latest', 'oldest', 'alphabetical'] as const).map((option) => (
            <button
              key={option}
              onClick={() => onSortChange(option)}
              className={`px-3 py-2 text-xs font-bold rounded-lg transition-all duration-200 ${
                sortBy === option
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {option === 'latest' ? 'Latest' : option === 'oldest' ? 'Oldest' : 'A–Z'}
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div>
        <p className="mb-3 text-xs font-bold text-slate-700 uppercase tracking-wider">Category</p>
        <div className="flex flex-wrap gap-2">
          {['All', ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`px-3 py-1.5 text-xs font-bold rounded-full transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Bookmarked Only Toggle */}
      <div className="border-t border-slate-100 pt-6">
        <button
          onClick={() => onBookmarkedOnlyChange?.(!bookmarkedOnly)}
          className={`w-full px-3 py-2.5 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 text-xs font-bold ${
            bookmarkedOnly
              ? 'bg-amber-100 text-amber-800'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Bookmark className="h-4 w-4" />
          {bookmarkedOnly ? 'Show All' : 'Bookmarked Only'}
        </button>
      </div>

      {/* Blog List */}
      <div className="space-y-3">
        {isLoading ? (
          <>
            <Skeleton className="h-36 rounded-lg" />
            <Skeleton className="h-36 rounded-lg" />
            <Skeleton className="h-36 rounded-lg" />
          </>
        ) : blogs.length === 0 ? (
          <div className="rounded-lg bg-slate-50 p-8 text-center border border-slate-100">
            <p className="text-sm font-semibold text-slate-600">No articles found</p>
            <p className="text-xs text-slate-500 mt-2">Try adjusting your search or filters</p>
          </div>
        ) : (
          blogs.map((blog) => (
            <Card
              key={blog.id}
              className={`p-5 space-y-3 cursor-pointer transition-all duration-200 ${
                selectedId === blog.id 
                  ? 'ring-2 ring-slate-900 shadow-lg bg-slate-50' 
                  : 'hover:shadow-md hover:bg-slate-50 border border-slate-100'
              }`}
              onClick={() => onSelect(blog.id)}
            >
              <div className="flex items-start justify-between gap-2">
                <Badge variant="secondary" className="text-xs rounded-full font-medium bg-slate-100 text-slate-700">
                  {blog.category}
                </Badge>
                {blog.featured && (
                  <Badge className="text-xs rounded-full bg-amber-100 text-amber-700 font-medium">✨ Featured</Badge>
                )}
              </div>
              <h3 className="text-sm font-bold text-slate-900 line-clamp-2 leading-tight">
                {blog.title}
              </h3>
              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                {blog.excerpt}
              </p>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <div className="text-xs text-slate-500 font-medium">
                  {formatDate(blog.createdAt)} • {blog.readTime} min
                </div>
                <div className="flex items-center gap-2">
                  {blog.favorite && (
                    <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                  )}
                  {isBookmarked?.(blog.id) && (
                    <Bookmark className="h-4 w-4 fill-amber-500 text-amber-500" />
                  )}
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
