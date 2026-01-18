import { useState, Suspense } from 'react';
import { useBlog } from './hooks/useBlog';
import { useFilteredBlogs, useCategories } from './hooks/useFilters';
import { useDebounce } from './hooks/useDebounce';
import { useBookmarks } from './hooks/useBookmarks';
import { useReadingProgress } from './hooks/useReadingProgress';
import { Header } from './components/Header';
import { BlogList } from './components/BlogList';
import { BlogDetail } from './components/BlogDetail';
import { CreateBlogDialog } from './components/CreateBlogDialog';
import { ErrorState } from './components/ErrorState';
import { Skeleton } from './components/ui/skeleton';

export default function App() {
  const [selectedBlogId, setSelectedBlogId] = useState<number | null>(1);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState<any>(null);
  const [searchInput, setSearchInput] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'latest' | 'oldest' | 'alphabetical'>('latest');
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState(false);

  const debouncedSearch = useDebounce(searchInput, 300);
  const { blogs, isLoading, error } = useBlog();
  const { bookmarks, toggleBookmark, isBookmarked } = useBookmarks();
  const progress = useReadingProgress();
  const categories = useCategories(blogs);
  let filteredBlogs = useFilteredBlogs(blogs, debouncedSearch, selectedCategory, sortBy);
  
  // Filter bookmarked only if toggle is on
  if (showBookmarkedOnly) {
    filteredBlogs = filteredBlogs.filter((blog) => bookmarks.has(blog.id));
  }
  
  const selectedBlog = blogs.find((b) => b.id === selectedBlogId);

  if (error) {
    return <ErrorState onRetry={() => window.location.reload()} />;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-slate-900 to-slate-700 z-50" style={{ width: `${progress}%`, transition: 'width 0.2s ease-out' }} />
      
      <Header onCreateClick={() => setIsDialogOpen(true)} />

      {/* Hero */}
      <div className="px-6 py-16 sm:py-24 border-b border-slate-100">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-slate-900 leading-tight">
            CA Monk Blog
          </h1>
          <p className="mt-4 text-lg text-slate-600 font-normal">
            Finance, Accounting & Career Insights
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-12 gap-8">
          {/* Left: Blog List (Sticky) */}
          <aside className="col-span-4 sticky top-24 h-fit">
            <Suspense fallback={<Skeleton className="h-96" />}>
              <BlogList
                blogs={filteredBlogs}
                selectedId={selectedBlogId}
                isLoading={isLoading}
                onSelect={setSelectedBlogId}
                onEdit={(blog) => {
                  setEditingBlog(blog);
                  setIsDialogOpen(true);
                }}
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                sortBy={sortBy}
                onSortChange={setSortBy}
                searchValue={searchInput}
                onSearchChange={setSearchInput}
                bookmarkedOnly={showBookmarkedOnly}
                onBookmarkedOnlyChange={setShowBookmarkedOnly}
                isBookmarked={isBookmarked}
                onBookmarkToggle={toggleBookmark}
              />
            </Suspense>
          </aside>

          {/* Right: Blog Detail */}
          <main className="col-span-8">
            <Suspense fallback={<Skeleton className="h-96" />}>
              <BlogDetail
                blog={selectedBlog || null}
                onEdit={(blog) => {
                  setEditingBlog(blog);
                  setIsDialogOpen(true);
                }}
                isBookmarked={selectedBlog ? isBookmarked(selectedBlog.id) : false}
                onBookmarkToggle={selectedBlog ? () => toggleBookmark(selectedBlog.id) : () => {}}
              />
            </Suspense>
          </main>
        </div>
      </div>

      <CreateBlogDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        editingBlog={editingBlog}
        onSuccess={() => {
          setIsDialogOpen(false);
          setEditingBlog(null);
        }}
      />
    </div>
  );
}
