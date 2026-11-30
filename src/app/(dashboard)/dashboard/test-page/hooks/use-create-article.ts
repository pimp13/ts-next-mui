import { ApiError, apiFetch } from "@/lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CreateArticleFormSchema } from "../schemas/create-form-schema";
import { ArticleFromTs } from "./use-articles-from-ts";
import { useSnackbar } from "notistack";

export function useCreateArticle() {
  const queryClient = useQueryClient();
  const { enqueueSnackbar } = useSnackbar();

  return useMutation({
    mutationFn: async (values: CreateArticleFormSchema) => {
      const res = await apiFetch<ArticleFromTs>("/articles/create", {
        method: "POST",
        body: JSON.stringify(values),
      });
      return res.data;
    },
    onSuccess: () => {
      // لیست مقاله‌ها دوباره fetch می‌شود
      queryClient.invalidateQueries({ queryKey: ["articles-from-ts"] });
      enqueueSnackbar("مقاله اضافه شد", { variant: "success" });

    },
    onError: (error) => {
      enqueueSnackbar(
        error instanceof ApiError ? error.message : "افزودن مقاله ناموفق بود",
        { variant: "error" },
      );
    },
  });
}