import { z } from "zod";

export const createArticleFormSchema = z.object({
  title: z.string().min(1, 'عنوان مقاله الزامی هست'),
  content: z.string().min(1, 'محتوا الزامی هست'),
  isActive: z.boolean(),
});

export type CreateArticleFormSchema = z.infer<typeof createArticleFormSchema>;