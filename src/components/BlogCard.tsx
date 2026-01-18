import { Card } from './ui/card';
import { Blog } from '../types/blog';
import { formatDate } from '../lib/utils';

interface BlogCardProps {
  blog: Blog;
  isSelected: boolean;
  onSelect: () => void;
  onEdit: () => void;
}

export function BlogCard({ blog, isSelected, onSelect, onEdit }: BlogCardProps) {
  return (
    <Card
      onClick={onSelect}
      className={`group cursor-pointer overflow-hidden transition-all ${
        isSelected ? 'border-blue-500 bg-blue-50' : 'hover:shadow-sm hover:border-slate-300'
      }`}
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="mb-2">
              <span className="inline-block rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                {blog.category}
              </span>
            </div>
            <h3 className="line-clamp-2 text-sm font-semibold text-slate-900 group-hover:text-blue-600">
              {blog.title}
            </h3>
            <p className="mt-1 line-clamp-1 text-xs text-slate-500">{blog.excerpt}</p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit();
            }}
            className="flex-shrink-0 rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            ✏️
          </button>
        </div>

        {/* Metadata */}
        <div className="mt-3 text-xs text-slate-500">
          {formatDate(blog.createdAt)} • {blog.readTime} min
        </div>
      </div>
    </Card>
  );
}
