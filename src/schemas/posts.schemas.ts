import * as z from "zod";

export const sharePostSchema = z.object({
  caption: z
    .string()
    .max(500, { message: "Your message must be 500 characters or fewer." }),
});

export type SharePostFormValues = z.infer<typeof sharePostSchema>;

export const editPostSchema = z.object({
  body: z.string()
    .max(500, { message: "Your message must be 500 characters or fewer." }),
});

export type EditPostFormValues = z.infer<typeof editPostSchema>;

export const createPostSchema = z.object({
  body: z.string().nonempty({ message: "Post text is required." }).max(5000, {
    message: "Post text must be 5000 characters or fewer.",
  }),
  privacy: z.enum(["public", "following", "only_me"]),
});

export type CreatePostFormValues = z.infer<typeof createPostSchema>;
