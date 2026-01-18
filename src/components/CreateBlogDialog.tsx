import { useState, useEffect } from 'react';
import { Blog, CreateBlogDTO } from '../types/blog';
import { useBlog } from '../hooks/useBlog';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog';
import { Button } from './ui/button';

const CATEGORIES = ['Finance', 'Technology', 'Tax', 'Career', 'Compliance'];

interface CreateBlogDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  editingBlog: Blog | null;
  onSuccess: () => void;
}

export function CreateBlogDialog({
  isOpen,
  onOpenChange,
  editingBlog,
  onSuccess,
}: CreateBlogDialogProps) {
  const { createBlog, updateBlog, isCreating, isUpdating } = useBlog();
  const [formData, setFormData] = useState<CreateBlogDTO>({
    title: '',
    content: '',
    excerpt: '',
    author: '',
    category: 'Finance',
    image: '',
    favorite: false,
    featured: false,
    readTime: 5,
  });

  useEffect(() => {
    if (editingBlog) {
      setFormData({
        title: editingBlog.title,
        content: editingBlog.content,
        excerpt: editingBlog.excerpt,
        author: editingBlog.author,
        category: editingBlog.category,
        image: editingBlog.image,
        favorite: editingBlog.favorite,
        featured: editingBlog.featured,
        readTime: editingBlog.readTime,
      });
    } else {
      setFormData({
        title: '',
        content: '',
        excerpt: '',
        author: '',
        category: 'Finance',
        image: '',
        favorite: false,
        featured: false,
        readTime: 5,
      });
    }
  }, [editingBlog, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.content.trim() || !formData.excerpt.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingBlog) {
      updateBlog({ id: editingBlog.id, blog: formData });
    } else {
      createBlog(formData);
    }

    onSuccess();
  };

  const isLoading = isCreating || isUpdating;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {editingBlog ? 'Edit Article' : 'Create New Article'}
          </DialogTitle>
          <DialogDescription>
            {editingBlog
              ? 'Update your article details'
              : 'Add a new article to your blog'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="text-sm font-medium text-slate-900">
              Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              required
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Enter article title"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Author */}
            <div>
              <label className="text-sm font-medium text-slate-900">
                Author *
              </label>
              <input
                type="text"
                value={formData.author}
                onChange={(e) =>
                  setFormData({ ...formData, author: e.target.value })
                }
                required
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                placeholder="Author name"
              />
            </div>

            {/* Category */}
            <div>
              <label className="text-sm font-medium text-slate-900">
                Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Read Time */}
            <div>
              <label className="text-sm font-medium text-slate-900">
                Read Time (minutes)
              </label>
              <input
                type="number"
                value={formData.readTime}
                onChange={(e) =>
                  setFormData({ ...formData, readTime: parseInt(e.target.value) })
                }
                min="1"
                max="60"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            {/* Image URL */}
            <div>
              <label className="text-sm font-medium text-slate-900">
                Cover Image URL
              </label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) =>
                  setFormData({ ...formData, image: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                placeholder="https://..."
              />
            </div>
          </div>

          {/* Excerpt */}
          <div>
            <label className="text-sm font-medium text-slate-900">
              Excerpt *
            </label>
            <textarea
              value={formData.excerpt}
              onChange={(e) =>
                setFormData({ ...formData, excerpt: e.target.value })
              }
              required
              rows={2}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Brief summary of the article"
            />
          </div>

          {/* Content */}
          <div>
            <label className="text-sm font-medium text-slate-900">
              Content *
            </label>
            <textarea
              value={formData.content}
              onChange={(e) =>
                setFormData({ ...formData, content: e.target.value })
              }
              required
              rows={6}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Full article content"
            />
          </div>

          {/* Checkboxes */}
          <div className="flex gap-6">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) =>
                  setFormData({ ...formData, featured: e.target.checked })
                }
                className="h-4 w-4 rounded border-slate-300"
              />
              <span className="text-sm text-slate-700">Featured article</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.favorite}
                onChange={(e) =>
                  setFormData({ ...formData, favorite: e.target.checked })
                }
                className="h-4 w-4 rounded border-slate-300"
              />
              <span className="text-sm text-slate-700">Mark as favorite</span>
            </label>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="secondary"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? 'Saving...' : editingBlog ? 'Update' : 'Create'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
