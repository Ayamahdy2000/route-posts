import { useEffect, useState } from "react";
import { Avatar, Button, ListBox, Select, Spinner } from "@heroui/react";
import { PaperPlane, Picture } from "@gravity-ui/icons";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Bounce, toast } from "react-toastify";

import type { PostPrivacy, PostUser } from "../../types/posts.types";
import {
  createPostSchema,
  type CreatePostFormValues,
} from "../../schemas/posts.schemas";

import { createPost } from "../../services/posts.services";
import EmojiPicker from "../EmojiPicker/EmojiPicker";

const privacyOptions: { id: PostPrivacy; label: string }[] = [
  { id: "public", label: "Public" },
  { id: "followers", label: "Followers" },
  { id: "onlyMe", label: "Only me" },
];

function CreatePost({ onPostCreated }: { onPostCreated: () => void }) {
  const [media, setMedia] = useState<File[]>([]);
  const [mediaPreviews, setMediaPreviews] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const storedUser = localStorage.getItem("user");

  const user = storedUser
    ? (JSON.parse(storedUser) as Partial<PostUser>)
    : null;

  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<CreatePostFormValues>({
    resolver: zodResolver(createPostSchema),
    mode: "all",
    defaultValues: {
      body: "",
      privacy: "public",
    },
  });

  // Generate media previews
  useEffect(() => {
    const previewUrls = media.map((file) => URL.createObjectURL(file));

    setMediaPreviews(previewUrls);

    return () => {
      previewUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [media]);

  // Handle media selection
  const handleMediaChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);

    if (files.length > 0) {
      setMedia((currentFiles) => [...currentFiles, ...files]);
    }

    event.target.value = "";
  };

  // Remove selected media
  const removeMedia = (index: number) => {
    setMedia((currentFiles) =>
      currentFiles.filter((_, itemIndex) => itemIndex !== index),
    );
  };

  // Submit post
  const submitPost = async (data: CreatePostFormValues) => {
    try {
      setIsLoading(true);

      await createPost(data.body, data.privacy, media);

      reset({
        body: "",
        privacy: data.privacy,
      });

      setMedia([]);

      toast.success("Post created successfully!", {
        position: "top-right",
        autoClose: 5000,
        theme: "light",
        transition: Bounce,
      });

      onPostCreated();
    } catch (error) {
      console.error("Failed to create post:", error);

      toast.error("Failed to create post. Please try again.", {
        position: "top-right",
        autoClose: 5000,
        theme: "light",
        transition: Bounce,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(submitPost)}
      className="mb-5 mx-auto lg:mx-0 w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
    >
      {/* User information */}
      <div className="flex items-center gap-3">
        <Avatar className="size-12 shrink-0">
          <Avatar.Image
            src={user?.photo}
            alt={user?.name || "Your profile"}
            className="object-cover"
          />
        </Avatar>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-google-bold text-brand-900">
            {user?.name}
          </p>

          {/* Privacy selection */}
          <Controller
            name="privacy"
            control={control}
            render={({ field }) => (
              <Select
                className="w-fit border-none bg-transparent px-0"
                aria-label="Post privacy"
                selectedKey={field.value}
                onSelectionChange={(key) => {
                  if (key) field.onChange(key);
                }}
              >
                <Select.Trigger className="bg-transparent px-0 pe-6 text-xs text-gray-400 shadow-none">
                  <Select.Value />
                  <Select.Indicator />
                </Select.Trigger>

                <Select.Popover>
                  <ListBox>
                    {privacyOptions.map((option) => (
                      <ListBox.Item
                        key={option.id}
                        id={option.id}
                        textValue={option.label}
                        className="text-xs text-slate-700"
                      >
                        {option.label}
                        <ListBox.ItemIndicator />
                      </ListBox.Item>
                    ))}
                  </ListBox>
                </Select.Popover>
              </Select>
            )}
          />
        </div>
      </div>

      {/* Post content */}
      <div className="mt-4">
        <textarea
          aria-label="Write a post"
          {...register("body")}
          placeholder={`What's on your mind${user?.name ? `, ${user.name}` : ""}?`}
          rows={5}
          className="w-full resize-none rounded-xl border border-slate-100 bg-slate-50 p-3 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-blue-300"
        />

        {errors.body?.message && (
          <p role="alert" className="mt-2 text-sm text-red-600">
            {errors.body.message}
          </p>
        )}
      </div>

      {/* Media previews */}
      {media.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-3">
          {media.map((file, index) => {
            const previewUrl = mediaPreviews[index];

            if (!previewUrl) return null;

            return (
              <div
                key={`${file.name}-${file.lastModified}-${index}`}
                className="relative w-fit"
              >
                {file.type.startsWith("video/") ? (
                  <video
                    src={previewUrl}
                    controls
                    className="max-h-64 max-w-full rounded-xl"
                  />
                ) : (
                  <img
                    src={previewUrl}
                    alt={file.name}
                    className="max-h-64 max-w-full rounded-xl object-cover"
                  />
                )}

                <button
                  type="button"
                  aria-label={`Remove ${file.name}`}
                  onClick={() => removeMedia(index)}
                  className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-black/70 text-lg leading-none text-white transition hover:bg-black"
                >
                  ×
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Post actions */}
      <div className="mt-3 flex flex-col justify-between gap-3 border-t border-slate-100 pt-3 md:flex-row md:items-center">
        <div className="flex items-center gap-4">
          {/* Upload media */}
          <label
            htmlFor="post-media"
            className="flex cursor-pointer items-center gap-2 text-sm text-slate-600 transition hover:text-emerald-600"
          >
            <Picture className="size-5 text-emerald-600" />
            Photo/video
            <input
              id="post-media"
              type="file"
              accept="image/*,video/*"
              multiple
              aria-label="Choose a photo or video"
              className="sr-only"
              onChange={handleMediaChange}
            />
          </label>

          {/* Emoji picker */}
          <div className="flex items-center gap-1 text-sm text-slate-600">
            <EmojiPicker
              onEmojiSelect={(emoji) =>
                setValue("body", `${getValues("body")}${emoji}`, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
            />

            <span>Feeling/activity</span>
          </div>
        </div>

        {/* Submit button */}
        <Button
          type="submit"
          isDisabled={isLoading}
          className="cursor-pointer rounded-lg bg-brand px-4 py-2 text-white hover:bg-brand-800 focus:ring focus:ring-brand-200 focus:ring-opacity-50"
        >
          {isLoading ? (
            <Spinner color="current" size="sm" />
          ) : (
            <>
              <PaperPlane className="size-4" />
              Post
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

export default CreatePost;
