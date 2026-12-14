import { useEffect, useRef, useState } from "react";
import { PaperPlane, Picture } from "@gravity-ui/icons";
import { Avatar, Button } from "@heroui/react";
import { useForm } from "react-hook-form";
import type { PostUser } from "../../types/posts.types";
import EmojiPicker from "../EmojiPicker/EmojiPicker";

type CommentFormValues = {
  content: string;
};

type CommentComposerProps = {
  user: PostUser;
  onSubmit?: (content: string, image?: File) => void;
};

function CommentComposer({ user, onSubmit }: CommentComposerProps) {
  const { register, handleSubmit, reset, setValue, getValues, watch } =
    useForm<CommentFormValues>({
      defaultValues: { content: "" },
    });
  const content = watch("content");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const handleImageChange = (file: File | undefined) => {
    setSelectedImage(file ?? null);
    setImagePreview(file ? URL.createObjectURL(file) : null);
  };

  const clearSelectedImage = () => {
    handleImageChange(undefined);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const submitComment = ({ content }: CommentFormValues) => {
   if (!onSubmit) {
     return;
   }
   onSubmit(content, selectedImage ?? undefined);
   reset();
   clearSelectedImage();
  };

  return (
    <form
      className="flex items-start gap-2.5"
      onSubmit={handleSubmit(submitComment)}
    >
      <Avatar className="mt-1 size-10 shrink-0">
        <Avatar.Image
          src={user.photo}
          alt={user.name}
          className="object-cover"
        />
      </Avatar>

      <div className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-100 px-4 py-3">
        {imagePreview && (
          <div className="mb-3 flex items-start gap-3">
            <img
              src={imagePreview}
              alt="Selected comment attachment"
              className="size-20 rounded-lg object-cover"
            />
            <button
              type="button"
              onClick={clearSelectedImage}
              className="text-sm text-slate-600 hover:text-red-600"
            >
              Remove image
            </button>
          </div>
        )}
        <textarea
          aria-label="Write a comment"
          {...register("content")}
          placeholder={`Comment as ${user.name}...`}
          rows={2}
          className="w-full resize-none bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-500"
        />

        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-4 text-slate-500">
            <button
              type="button"
              aria-label="Add image"
              onClick={() => fileInputRef.current?.click()}
              className="hover:text-brand"
            >
              <Picture className="size-5" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              aria-label="Choose an image"
              className="hidden"
              onChange={(event) => handleImageChange(event.target.files?.[0])}
            />
            <EmojiPicker
              onEmojiSelect={(emoji) =>
                setValue("content", `${getValues("content")}${emoji}`, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
            />
          </div>

          <Button
            type="submit"
            aria-label="Send comment"
            isDisabled={!content.trim() && !selectedImage}
            className="flex size-11 items-center justify-center rounded-full bg-brand-500 cursor-pointer text-white shadow-sm transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <PaperPlane className="size-5" />
          </Button>
        </div>
      </div>
    </form>
  );
}

export default CommentComposer;
