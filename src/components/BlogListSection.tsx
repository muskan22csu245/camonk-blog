import { Blog } from '../types/blog';
import { BlogCard } from './BlogCard';
import { Skeleton } from './ui/skeleton';
import { Search } from 'lucide-react';

interface BlogListSectionProps {
  blogs: Blog[];
  selectedId: number | null;
  isLoading: boolean;
  onSelect: (id: number) => void;
  onEdit: (blog: Blog) => void;
  searchValue: string;
  onSearchChange: (value: string) => void;
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  sortBy: 'latest' | 'oldest' | 'alphabetical';
  onSortChange: (sort: 'latest' | 'oldest' | 'alphabetical') => void;
}

export function BlogListSection({
  blogs,
  selectedId,
  isLoading,
  onSelect,
  onEdit,
  searchValue,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
}: BlogListSectionProps) {
  return (
    <div className="sticky top-0 h-screen overflow-y-auto">
      {/* Filters & Search */}
      <div className="space-y-6 border-b border-slate-200 bg-white p-6">
        {/* Search */}
        <div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white pl-10 pr-4 py-2 text-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Sort */}
        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-700">Sort</h3>
          <div className="space-y-2">
            {(['latest', 'oldest', 'alphabetical'] as const).map((option) => (
              <label key={option} className="flex cursor-pointer items-center gap-2">
                <input
                  type="radio"
                  name="sort"
                  value={option}
                  checked={sortBy === option}
                  onChange={() => onSortChange(option)}
                  className="h-4 w-4 cursor-pointer border-slate-300 text-blue-600"
                />
                <span className="text-sm text-slate-600 capitalize">
                  {option === 'alphabetical' ? 'A–Z' : option}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-700">Category</h3>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => onCategoryChange(category)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Blog List */}
      <div className="bg-white p-6">
        <h2 className="mb-4 text-sm font-semibold text-slate-900">Latest Articles</h2>

        {isLoading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-20 w-full" />
            ))}
          </div>
        ) : blogs.length === 0 ? (
          <p className="text-sm text-slate-500">No articles found.</p>
        ) : (
          <div className="space-y-2">
            {blogs.map((blog) => (
              <BlogCard
                key={blog.id}
                blog={blog}
                isSelected={selectedId === blog.id}
                onSelect={() => onSelect(blog.id)}
                onEdit={() => onEdit(blog)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
