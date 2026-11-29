import { User } from "@/features/auth/types";
import { apiFetch } from "@/lib/api";
import { useQuery } from "@tanstack/react-query";

export interface ArticleFromTs {
  id: string;
  title: string;
  content: string;
  meta: any;
  publishedAt: string;
  isActive: boolean;
  view_count: number;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

type ArticlesFromTsResponse = {
  articles: ArticleFromTs[];
  user: User;
}

export function useArticlesFormTs() {
  return useQuery({
    queryKey: ['articles-from-ts'],
    queryFn: async () => (await apiFetch<ArticlesFromTsResponse>('/articles/all')).data ?? { articles: [], user: null },
  });
}