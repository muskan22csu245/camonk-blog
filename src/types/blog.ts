export interface Blog {
  id: number;
  title: string;
  content: string;
  excerpt: string;
  author: string;
  category: string;
  image: string;
  createdAt: string;
  updatedAt: string;
  favorite: boolean;
  featured: boolean;
  readTime: number;
  views: number;
}

export type CreateBlogDTO = Omit<Blog, 'id' | 'createdAt' | 'updatedAt' | 'views'>;
export type UpdateBlogDTO = Partial<CreateBlogDTO>;
