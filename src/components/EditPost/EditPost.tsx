import { useEffect, useState, useContext } from "react";
import { Avatar, Button, Spinner } from "@heroui/react";
import { UserDataContext } from "../../context/UserDataContext.tsx";
import { Picture } from "@gravity-ui/icons";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Bounce, toast } from "react-toastify";
import {
  editPostSchema,
  type EditPostFormValues,
} from "../../schemas/posts.schemas";

import { updatePost } from "../../services/posts.services";
import EmojiPicker from "../EmojiPicker/EmojiPicker";
type EditPostProps = {
  post: any;
  onCancel: () => void;
  onEditPost: (data: { body: string; image: string | null }) => void;
};
function EditPost({ post, onCancel, onEditPost }: EditPostProps) {
  const [editMedia, setEditMedia] = useState<File | null>(null);
  const [editMediaPreview, setEditMediaPreview] = useState<null | string>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useContext(UserDataContext);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<EditPostFormValues>({
    resolver: zodResolver(editPostSchema),
    mode: "all",
    defaultValues: {
      body: post?.body ?? "",
    },
  });
  useEffect(() => {
    if (post.image) {
      setEditMediaPreview(post.image);
    } else {
      setEditMediaPreview(null);
    }
  }, [post]);
  const handleEditMediaChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0] ?? null;
    if (file) {
      setEditMedia(file);
      setEditMediaPreview(URL.createObjectURL(file));
    }
    event.target.value = "";
  };

  const savePostEdit = async ({ body }: EditPostFormValues) => {
    if (!post) return;
    try {
      setIsLoading(true);

      const formData = new FormData();
      formData.append("body", body);
      if (editMedia) {
        formData.append("image", editMedia);
      }
      await updatePost(post.id, formData);
      setValue("body", body);
      onCancel();
      onEditPost({ body, image: editMediaPreview ?? post.image });
      toast.success("Post updated successfully!", {
        position: "top-right",
        autoClose: 5000,
        theme: "light",
        transition: Bounce,
      });
    } catch (error) {
      toast.error("Failed to update post. Please try again.", {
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
      onSubmit={handleSubmit(savePostEdit)}
      className="mb-5 mx-auto lg:mx-0 w-full max-w-3xl rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
    >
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
        </div>
      </div>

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

      {editMediaPreview && (
        <div className="relative mt-3 w-fit">
          <img
            src={editMediaPreview}
            alt="Selected media"
            className="max-h-64 max-w-full rounded-xl object-cover"
          />
        </div>
      )}

      <div className="mt-3 flex flex-col justify-between gap-3 border-t border-slate-100 pt-3 md:flex-row md:items-center">
        <div className="flex items-center gap-4">
          <label
            htmlFor="edit-media"
            className="flex cursor-pointer items-center gap-2 text-sm text-slate-600 transition hover:text-emerald-600"
          >
            <Picture className="size-5 text-emerald-600" />
            Photo/video
            <input
              id="edit-media"
              type="file"
              accept="image/*"
              aria-label="Choose a photo or video"
              className="sr-only"
              onChange={handleEditMediaChange}
            />
          </label>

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
        <div className="mt-2 flex justify-end gap-2">
          <Button
            type="button"
            className={`border border-brand text-brand bg-transparent hover:bg-brand-800 hover:text-white focus:ring focus:ring-brand-200 focus:ring-opacity-50 rounded-lg py-2 px-4`}
            onPress={() => {
              reset({ body: post.body });
              onCancel();
            }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            isDisabled={isLoading}
            className={`bg-brand text-white hover:bg-brand-800 focus:ring focus:ring-brand-200 focus:ring-opacity-50 rounded-lg py-2 px-4`}
          >
            {isLoading ? <Spinner color="current" size="sm" /> : <>Save Post</>}
          </Button>
        </div>
      </div>
    </form>
  );
}

export default EditPost;
