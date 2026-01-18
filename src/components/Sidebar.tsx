import { Search } from 'lucide-react';

interface SidebarProps {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  sortBy: 'latest' | 'oldest' | 'alphabetical';
  onSortChange: (sort: 'latest' | 'oldest' | 'alphabetical') => void;
  searchValue: string;
  onSearchChange: (value: string) => void;
}

export function Sidebar({
  categories,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  searchValue,
  onSearchChange,
}: SidebarProps) {
  return (
    <div className="sticky top-16 space-y-6 border-r border-slate-200 bg-white p-6">
      {/* Search */}
      <div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search articles..."
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white pl-10 pr-4 py-2 text-sm placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Sort */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-slate-900">Sort By</h3>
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
        <h3 className="mb-3 text-sm font-semibold text-slate-900">Categories</h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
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
  );
}
