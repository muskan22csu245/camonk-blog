import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { Skeleton } from './ui/skeleton';
import { formatDate } from '../lib/utils';
import { Blog } from '../types/blog';
import { Edit2, Trash2, Heart, Bookmark } from 'lucide-react';
import { useBlog } from '../hooks/useBlog';
import { useState } from 'react';

interface BlogDetailProps {
  blog: Blog | null;
  onEdit: (blog: Blog) => void;
  isBookmarked?: boolean;
  onBookmarkToggle?: () => void;
}

export function BlogDetail({ blog, onEdit, isBookmarked = false, onBookmarkToggle }: BlogDetailProps) {
  const { deleteBlog, toggleFavorite } = useBlog();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  if (!blog) {
    return (
      <Card className="p-6 space-y-6">
        <Skeleton className="h-64" />
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <div className="space-y-3">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
        </div>
      </Card>
    );
  }

  const handleDelete = () => {
    deleteBlog(blog.id);
    setShowDeleteConfirm(false);
  };

  return (
    <Card className="p-8 space-y-8">
      {/* Cover Image */}
      {blog.image && (
        <div className="overflow-hidden rounded-xl -mx-8 -mt-8 mb-4">
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-[200px] object-cover"
          />
        </div>
      )}

      {/* Title Section */}
      <div>
        <h1 className="text-5xl font-bold tracking-tight text-slate-900 leading-tight mb-4">
          {blog.title}
        </h1>
        
        {/* Metadata Row */}
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600 border-b border-slate-100 pb-6">
          <Badge variant="secondary" className="rounded-full font-semibold">
            {blog.category}
          </Badge>
          <div className="flex items-center gap-3 flex-wrap">
            <span className="font-semibold text-slate-800">{blog.author}</span>
            <span className="text-slate-300">•</span>
            <span>{formatDate(blog.createdAt)}</span>
            <span className="text-slate-300">•</span>
            <span>{blog.readTime} min read</span>
            {blog.views && (
              <>
                <span className="text-slate-300">•</span>
                <span className="text-slate-500">{blog.views.toLocaleString()} views</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Excerpt */}
      {blog.excerpt && (
        <blockquote className="border-l-4 border-slate-400 pl-6 py-0 italic text-slate-700 text-lg leading-relaxed font-light">
          {blog.excerpt}
        </blockquote>
      )}

      {/* Body Content */}
      <div className="text-slate-700 space-y-6 leading-relaxed [&_p]:text-base [&_p]:leading-8 [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:mt-8 [&_h2]:mb-4 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:mt-6 [&_h3]:mb-3 [&_ul]:list-disc [&_ul]:list-inside [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:list-inside [&_ol]:space-y-2 [&_li]:text-base [&_strong]:font-semibold [&_em]:italic whitespace-pre-wrap">
        {blog.content}
      </div>

      {/* Actions Footer */}
      <div className="flex items-center justify-between pt-8 border-t border-slate-100">
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => toggleFavorite({ id: blog.id, favorite: !blog.favorite })}
            className="gap-2 hover:bg-red-50 hover:text-red-600 transition-all"
          >
            <Heart className={`h-5 w-5 transition-all ${blog.favorite ? 'fill-red-500 text-red-500' : 'text-slate-400'}`} />
            <span className="text-xs font-medium">{blog.favorite ? 'Liked' : 'Like'}</span>
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={onBookmarkToggle}
            className="gap-2 hover:bg-amber-50 hover:text-amber-600 transition-all"
          >
            <Bookmark className={`h-5 w-5 transition-all ${isBookmarked ? 'fill-amber-500 text-amber-500' : 'text-slate-400'}`} />
            <span className="text-xs font-medium">{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => onEdit(blog)}
            className="gap-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-all"
          >
            <Edit2 className="h-4 w-4" />
            <span className="text-xs font-medium">Edit</span>
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setShowDeleteConfirm(true)}
            className="gap-2 text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="rounded-lg bg-red-50 p-5 border border-red-200">
          <p className="text-sm font-semibold text-red-900 mb-1">Delete this article?</p>
          <p className="text-xs text-red-700 mb-4">This action cannot be undone.</p>
          <div className="flex gap-3">
            <Button 
              size="sm" 
              variant="outline" 
              onClick={() => setShowDeleteConfirm(false)}
              className="text-xs"
            >
              Cancel
            </Button>
            <Button 
              size="sm" 
              variant="destructive" 
              onClick={handleDelete}
              className="text-xs"
            >
              Delete Article
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}
