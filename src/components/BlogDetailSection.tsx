import { Skeleton } from './ui/skeleton';
import { Blog } from '../types/blog';
import { formatDate } from '../lib/utils';
import { Button } from './ui/button';
import { useBlog } from '../hooks/useBlog';

interface BlogDetailSectionProps {
  blog: Blog | null;
  onEdit: (blog: Blog) => void;
}

export function BlogDetailSection({ blog, onEdit }: BlogDetailSectionProps) {
  const { deleteBlog, toggleFavorite } = useBlog();

  if (!blog) {
    return (
      <div className="space-y-8 p-8">
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-8 border-l border-slate-200 p-8">
      {/* Cover Image */}
      {blog.image && (
        <div className="overflow-hidden rounded-lg bg-slate-100">
          <img
            src={blog.image}
            alt={blog.title}
            className="aspect-video w-full object-cover"
            loading="lazy"
          />
        </div>
      )}

      {/* Article Header */}
      <div className="space-y-4">
        <div className="inline-block">
          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
            {blog.category}
          </span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          {blog.title}
        </h1>

        {/* Metadata */}
        <div className="flex flex-wrap items-center gap-4 border-t border-b border-slate-200 py-4 text-sm text-slate-600">
          <span>By {blog.author}</span>
          <span>•</span>
          <span>{formatDate(blog.createdAt)}</span>
          <span>•</span>
          <span>{blog.readTime} min read</span>
        </div>
      </div>

      {/* Content */}
      <div className="prose prose-sm max-w-none space-y-6 text-slate-700">
        {/* Excerpt */}
        <blockquote className="border-l-4 border-blue-600 pl-4 italic text-slate-600 not-italic">
          {blog.excerpt}
        </blockquote>

        {/* Body */}
        <div className="whitespace-pre-wrap leading-relaxed">
          {blog.content}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2 border-t border-slate-200 pt-6">
        <Button
          onClick={() => onEdit(blog)}
          variant="secondary"
          className="flex-1"
        >
          ✏️ Edit
        </Button>
        <Button
          onClick={() => {
            if (confirm('Delete this article?')) {
              deleteBlog(blog.id);
            }
          }}
          variant="danger"
          className="flex-1"
        >
          🗑️ Delete
        </Button>
        <Button
          onClick={() => toggleFavorite({ id: blog.id, favorite: !blog.favorite })}
          variant="secondary"
          className="flex-1"
        >
          {blog.favorite ? '❤️ Liked' : '🤍 Like'}
        </Button>
      </div>
    </div>
  );
}
