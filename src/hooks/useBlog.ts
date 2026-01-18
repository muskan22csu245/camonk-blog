import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { Blog, CreateBlogDTO } from '../types/blog';

const API_URL = 'http://localhost:3001/blogs';

// Query keys for TanStack Query
export const blogKeys = {
  all: ['blogs'] as const,
  lists: () => [...blogKeys.all, 'list'] as const,
  list: (filters: string) => [...blogKeys.lists(), { filters }] as const,
  details: () => [...blogKeys.all, 'detail'] as const,
  detail: (id: number) => [...blogKeys.details(), id] as const,
};

export function useBlog() {
  const queryClient = useQueryClient();

  // Fetch all blogs
  const { data: blogs = [], isLoading, error } = useQuery({
    queryKey: blogKeys.all,
    queryFn: async () => {
      const response = await axios.get<Blog[]>(API_URL);
      return response.data;
    },
  });

  // Create blog mutation
  const createMutation = useMutation({
    mutationFn: async (blog: CreateBlogDTO) => {
      const response = await axios.post(API_URL, {
        ...blog,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: blogKeys.all });
    },
  });

  // Update blog mutation
  const updateMutation = useMutation({
    mutationFn: async ({ id, blog }: { id: number; blog: CreateBlogDTO }) => {
      const response = await axios.put(`${API_URL}/${id}`, {
        ...blog,
        updatedAt: new Date().toISOString(),
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: blogKeys.all });
    },
  });

  // Delete blog mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await axios.delete(`${API_URL}/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: blogKeys.all });
    },
  });

  // Toggle favorite mutation
  const toggleFavoriteMutation = useMutation({
    mutationFn: async ({ id, favorite }: { id: number; favorite: boolean }) => {
      const response = await axios.patch(`${API_URL}/${id}`, { favorite });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: blogKeys.all });
    },
  });

  return {
    blogs,
    isLoading,
    error,
    createBlog: createMutation.mutate,
    updateBlog: updateMutation.mutate,
    deleteBlog: deleteMutation.mutate,
    toggleFavorite: toggleFavoriteMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
    createError: createMutation.error,
    updateError: updateMutation.error,
    deleteError: deleteMutation.error,
  };
}

