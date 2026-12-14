import { useOverlayState, Avatar, Button, Modal } from "@heroui/react";
import { useState } from "react";
import { NodesRight } from "@gravity-ui/icons";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { Post } from "../../types/posts.types";
import {
  sharePostSchema,
  type SharePostFormValues,
} from "../../schemas/posts.schemas";
import EmojiPicker from "../EmojiPicker/EmojiPicker";

type SharePostModalProps = {
  post: Post;
  onShare: (postId: string, caption: string) => Promise<void>;
};

function SharePostModal({ post, onShare }: SharePostModalProps) {
  const [isLoading, setLoading] = useState(false);

  const modalState = useOverlayState();
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<SharePostFormValues>({
    resolver: zodResolver(sharePostSchema),
    defaultValues: { caption: "" },
  });
  const originalPost = post.isShare && post.sharedPost ? post.sharedPost : post;

  const submitShare = async ({ caption }: SharePostFormValues) => {
    clearErrors();
    try {
      setLoading(true);
      await onShare(post.id, caption.trim());
      reset();
      modalState.close();
    } catch {
      setError("root.server", {
        message: "Could not share this post. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal state={modalState}>
      <Button
        type="button"
        variant="tertiary"
        onPress={modalState.open}
        className="flex w-full cursor-pointer items-center bg-transparent justify-center gap-2 rounded-lg py-3 text-sm font-google-bold text-slate-600 hover:bg-slate-50"
      >
        <NodesRight className="size-5" />
        Share
      </Button>

      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Share post</Modal.Heading>
            </Modal.Header>
            <form onSubmit={handleSubmit(submitShare)}>
              <Modal.Body className="space-y-3">
                <div className="relative">
                  <textarea
                    aria-label="Add a message to your share"
                    {...register("caption")}
                    placeholder="Say something about this..."
                    rows={3}
                    className="w-full resize-none rounded-xl border border-slate-200 bg-white p-3 pb-12 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-blue-400"
                  />
                  <div className="absolute bottom-1 left-1">
                    <EmojiPicker
                      onEmojiSelect={(emoji) =>
                        setValue(
                          "caption",
                          `${getValues("caption")}${emoji}`,
                          {
                            shouldDirty: true,
                            shouldValidate: true,
                          },
                        )
                      }
                    />
                  </div>
                </div>
                {errors.caption?.message && (
                  <p role="alert" className="text-sm text-red-600">
                    {errors.caption.message}
                  </p>
                )}

                <article className="overflow-hidden rounded-xl border border-slate-200">
                  <header className="flex items-center gap-2.5 p-3">
                    <Avatar className="size-8 shrink-0">
                      <Avatar.Image
                        src={originalPost.user.photo}
                        alt={originalPost.user.name}
                        className="object-cover"
                      />
                    </Avatar>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-google-bold text-slate-900">
                        {originalPost.user.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        @{originalPost.user.username}
                      </p>
                    </div>
                  </header>
                  {originalPost.body && (
                    <p className="whitespace-pre-wrap px-3 pb-3 text-sm text-slate-700">
                      {originalPost.body}
                    </p>
                  )}
                  {originalPost.image && (
                    <img
                      src={originalPost.image}
                      alt={`Post by ${originalPost.user.name}`}
                      className="max-h-72 w-full object-cover"
                    />
                  )}
                </article>

                {errors.root?.server?.message && (
                  <p role="alert" className="text-sm text-red-600">
                    {errors.root.server.message}
                  </p>
                )}
              </Modal.Body>
              <Modal.Footer>
                <Button
                  type="button"
                  className={`border border-brand text-brand bg-transparent hover:bg-brand-800 hover:text-white focus:ring focus:ring-brand-200 focus:ring-opacity-50 rounded-lg py-2 px-4`}
                  onPress={modalState.close}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className={`bg-brand text-white hover:bg-brand-800  rounded-lg py-2 px-4`}
                  
                  isDisabled={isLoading}
                >
                  Share now
                </Button>
              </Modal.Footer>
            </form>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}

export default SharePostModal;
