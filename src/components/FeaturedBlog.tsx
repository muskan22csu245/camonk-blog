import { Blog } from '../types/blog';

interface FeaturedBlogProps {
  blog: Blog;
  onSelect: (id: number) => void;
}

export function FeaturedBlog({ blog, onSelect }: FeaturedBlogProps) {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Featured Image */}
          <div className="rounded-lg overflow-hidden shadow-xl">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-64 lg:h-80 object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Featured Content */}
          <div>
            <div className="inline-block bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold mb-4">
              ⭐ FEATURED
            </div>
            <h2 className="text-4xl font-bold mb-4 leading-tight">{blog.title}</h2>
            <p className="text-blue-100 text-lg mb-6">{blog.excerpt}</p>

            <div className="flex flex-wrap gap-4 mb-6 text-sm">
              <div className="flex items-center gap-2">
                <span>👤</span>
                <span>{blog.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>📅</span>
                <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <span>⏱️</span>
                <span>{blog.readTime} min read</span>
              </div>
              <div className="flex items-center gap-2">
                <span>👁️</span>
                <span>{blog.views.toLocaleString()} views</span>
              </div>
            </div>

            <button
              onClick={() => onSelect(blog.id)}
              className="bg-white text-blue-600 font-bold px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors"
            >
              Read Full Article →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
