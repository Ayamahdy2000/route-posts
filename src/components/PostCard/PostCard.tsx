import {
  Bookmark,
  Comment,
  Globe,
  ThumbsUp,
  EllipsisVertical,
  Pencil,
  TrashBin,
  BookmarkFill,
} from "@gravity-ui/icons";
import { Button, Dropdown, Label, Avatar } from "@heroui/react";
import { useNavigate } from "react-router";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createComment,
  deleteComment,
  getCommentsByPostId,
  updateComment,
} from "../../services/comments.services.ts";
import type { Post, PostComment, PostLikes } from "../../types/posts.types";
import CommentsSection from "../Comments/CommentsSection";
import PostLikesModal from "../PostLikes/PostLikesModal";
import {
  getLikesByPostId,
  deletePost,
  sharePost,
  toggleLike,
  toggleSavePost,
  updatePost,
} from "../../services/posts.services";
import SharePostModal from "../SharePost/SharePostModal";
import { Bounce, toast } from "react-toastify";
import EmojiPicker from "../EmojiPicker/EmojiPicker";
import {
  editPostSchema,
  type EditPostFormValues,
} from "../../schemas/posts.schemas";
interface PostCardProps {
  post: Post | null;
  isDetailsPage?: boolean;
}

function PostCard({ post, isDetailsPage = false }: PostCardProps) {
  const [showComments, setShowComments] = useState(
    post?.topComment ? true : false,
  );
  const [likes, setLikes] = useState<PostLikes[]>([]);
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [isDeleted, setIsDeleted] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditingPost, setIsEditingPost] = useState(false);
  const [postBody, setPostBody] = useState(post?.body ?? "");
  const [commentContent, setCommentContent] = useState<PostComment[]>(() =>
    post?.topComment && !isDetailsPage ? [post.topComment] : [],
  );
  const page = useRef<number>(1);
  const likesPage = useRef<number>(1);
  const [numberOfComments, setNumOfComments] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [liked, setLiked] = useState<boolean>(false);
  const storedUser = localStorage.getItem("user");
  const currentUserId = storedUser ? JSON.parse(storedUser)._id : null;

  const navigate = useNavigate();
  const {
    register,
    handleSubmit,

    setValue,
    getValues,
    reset,
    formState: { errors },
  } = useForm<EditPostFormValues>({
    resolver: zodResolver(editPostSchema),
    defaultValues: { body: post?.body ?? "" },
  });

  const fetchComments = async (pageNumber: number, append = false) => {
    if (!post?.id) return;

    try {
      setLoading(true);
      const data = await getCommentsByPostId(post.id, pageNumber);
      setCommentContent((currentComments) =>
        append
          ? [...currentComments, ...data.data.comments]
          : data.data.comments,
      );
      page.current = data.meta.pagination.currentPage;
      setNumOfComments(data.meta.pagination.numberOfPages);
    } catch (error) {
      console.error("Failed to fetch comments:", error);
    } finally {
      setLoading(false);
    }
  };
  const fetchLikes = async (pageNumber: number) => {
    if (!post?.id) return;
    try {
      setLoading(true);
      const data = await getLikesByPostId(post.id, pageNumber);
      setLikes(data.data.likes);
      setLiked(
        data.data.likes.find((like: PostLikes) => like._id === currentUserId)
          ? true
          : false,
      );
    } catch (error) {
      console.error("Failed to fetch likes:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (post?.id && isDetailsPage) {
      page.current = 1;
      void fetchComments(1);
    }
  }, [isDetailsPage]);
  useEffect(() => {
    if (post?.id) {
      likesPage.current = 1;
      void fetchLikes(1);
    }
  }, []);
  if (!post || isDeleted) return null;
  const sharedPost = post.isShare ? post.sharedPost : null;
  const postImage = post.isShare ? null : post.image || post.sharedPost?.image;
  const formatPostTime = (date: string) => {
    const minutes = Math.floor(
      (Date.now() - new Date(date).getTime()) / 60_000,
    );

    if (minutes < 1) return "now";
    if (minutes < 60) return `${minutes}m`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h`;

    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d`;

    return new Date(date).toLocaleDateString();
  };
  const onAddComment = async (content: string, image?: File) => {
    const formData = new FormData();
    formData.append("content", content);
    if (image) {
      formData.append("image", image);
    }
    try {
      const response = await createComment(post.id, formData);
      setCommentContent((currentComments) => [
        response.data.comment,
        ...currentComments,
      ]);
    } catch (error) {
      console.error("Failed to create comment:", error);
    }
  };

  const onDeleteComment = async (commentId: string) => {
    try {
      await deleteComment(post.id, commentId);
      setCommentContent((currentComments) =>
        currentComments.filter((comment) => comment._id !== commentId),
      );
    } catch (error) {
      console.error("Failed to delete comment:", error);
    }
  };
  const handleLike = async () => {
    if (!post?.id) return;
    try {
      await toggleLike(post.id);
      void fetchLikes(1);
    } catch (error) {
      console.error("Failed to toggle like:", error);
    }
  };
  const handleShare = async (postId: string, caption: string) => {
    await sharePost(postId, caption);
  };
  const savePostEdit = async ({ body }: EditPostFormValues) => {
    if (!post) return;

    try {
      const formData = new FormData();
      formData.append("body", body);
      await updatePost(post.id, formData);
      setPostBody(body);
      setIsEditingPost(false);
      toast.success("Post updated successfully!", {
        position: "top-right",
        autoClose: 5000,
        theme: "light",
        transition: Bounce,
      });
    } catch (error) {
      console.error("Failed to update post:", error);
    }
  };

  const onEditComment = async (
    commentId: string,
    content: string,
  ): Promise<boolean> => {
    const trimmedContent = content.trim();
    if (!trimmedContent) return false;

    try {
      const formData = new FormData();
      formData.append("content", trimmedContent);

      await updateComment(post.id, commentId, formData);
      setCommentContent((currentComments) =>
        currentComments.map((currentComment) =>
          currentComment._id === commentId
            ? { ...currentComment, content: trimmedContent }
            : currentComment,
        ),
      );
      return true;
    } catch (error) {
      console.error("Failed to edit comment:", error);
      return false;
    }
  };

  const loadMoreComments = () => {
    const pageMore = post.commentsCount > 10 ? page.current + 1 : 1;
    const append = post.commentsCount > 10 ? true : false;
    void fetchComments(pageMore, append);
  };
  const savedPost = async () => {
    try {
      await toggleSavePost(post.id);
      setIsSaved(!isSaved);
      toast.success("Post saved successfully!", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        theme: "light",
        transition: Bounce,
      });
    } catch (error) {
      console.error("Failed to save post:", error);
    }
  };
  const handleDeletePost = async () => {
    if (isDeleting) return;

    setIsDeleting(true);
    try {
      await deletePost(post.id);
      setIsDeleted(true);
      toast.success("Post deleted successfully!", {
        position: "top-right",
        autoClose: 5000,
        theme: "light",
        transition: Bounce,
      });
    } catch (error) {
      console.error("Failed to delete post:", error);
      toast.error("Could not delete this post. Please try again.", {
        position: "top-right",
        autoClose: 5000,
        theme: "light",
        transition: Bounce,
      });
    } finally {
      setIsDeleting(false);
    }
  };
  return (
    <article className=" mb-4 w-full max-w-3xl overflow-hidden  mx-auto lg:mx-0 rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div
        onClick={() => {
          if (!isDetailsPage) {
            navigate(`/posts/${post.id}`);
          }
        }}
        className="cursor-pointer"
      >
        <header className="flex items-center justify-between gap-3 p-4">
          <div className="flex min-w-0 items-center gap-3">
            <Avatar className="size-12 shrink-0">
              <Avatar.Image
                src={post.user.photo}
                alt={post.user.name}
                className="object-cover"
              />
            </Avatar>
            <div className="min-w-0">
              <p className="text-sm leading-5 text-slate-600">
                <span className="font-google-bold text-brand-900">
                  {post.user.name}
                </span>
              </p>
              <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                <span>{formatPostTime(post.createdAt)}</span>
                <span aria-hidden="true">·</span>
                <Globe className="size-3.5" aria-label={post.privacy} />
                <span className="">{post.privacy}</span>
              </div>
            </div>
          </div>
          <Dropdown>
            <Button isIconOnly aria-label="Menu" variant="secondary">
              <EllipsisVertical className="outline-none" />
            </Button>
            <Dropdown.Popover>
              <Dropdown.Menu
                onAction={(key) => {
                  if (key === "save-post") {
                    void savedPost();
                  } else if (key === "edit-post") {
                    setIsEditingPost(true);
                  } else if (key === "delete-post") {
                    void handleDeletePost();
                  }
                }}
              >
                <Dropdown.Section>
                  <Dropdown.Item id="save-post" textValue="saved">
                    <div className="flex h-8 items-center justify-center pt-px">
                      {isSaved ? (
                        <BookmarkFill className="size-4 shrink-0 text-muted" />
                      ) : (
                        <Bookmark className="size-4 shrink-0 text-muted" />
                      )}
                    </div>
                    <div className="flex flex-col">
                      <Label>Saved</Label>
                    </div>
                  </Dropdown.Item>
                  {currentUserId === post.user._id && (
                    <Dropdown.Item id="edit-post" textValue="Edit post">
                      <div className="flex h-8 items-center justify-center pt-px">
                        <Pencil className="size-4 shrink-0 text-muted" />
                      </div>
                      <div className="flex flex-col">
                        <Label>Edit post</Label>
                      </div>
                    </Dropdown.Item>
                  )}
                </Dropdown.Section>
                {currentUserId === post.user._id && (
                  <Dropdown.Section>
                    <Dropdown.Item
                      id="delete-post"
                      textValue="Delete post"
                      variant="danger"
                    >
                      <div className="flex h-8 items-center justify-center pt-px">
                        <TrashBin className="size-4 shrink-0 text-danger" />
                      </div>
                      <div className="flex flex-col">
                        <Label>Delete post</Label>
                      </div>
                    </Dropdown.Item>
                  </Dropdown.Section>
                )}
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown>
        </header>
        {isEditingPost ? (
          <form
            className="px-5 py-3"
            onClick={(event) => event.stopPropagation()}
            onSubmit={handleSubmit(savePostEdit)}
          >
            <div className="relative">
              <textarea
                aria-label="Edit post text"
                {...register("body")}
                rows={3}
                className="w-full resize-none rounded-xl border border-slate-200 bg-white p-3 pb-12 text-sm text-slate-700 outline-none focus:border-blue-400"
              />
              <div className="absolute bottom-1 left-1">
                <EmojiPicker
                  onEmojiSelect={(emoji) =>
                    setValue("body", `${getValues("body")}${emoji}`, {
                      shouldDirty: true,
                      shouldValidate: true,
                    })
                  }
                />
              </div>
            </div>
            {errors.body?.message && (
              <p role="alert" className="mt-1 text-sm text-red-600">
                {errors.body.message}
              </p>
            )}
            {errors.root?.server?.message && (
              <p role="alert" className="mt-1 text-sm text-red-600">
                {errors.root.server.message}
              </p>
            )}
            <div className="mt-2 flex justify-end gap-2">
              <Button
                type="button"
                className={`border border-brand text-brand bg-transparent hover:bg-brand-800 hover:text-white focus:ring focus:ring-brand-200 focus:ring-opacity-50 rounded-lg py-2 px-4`}
                onPress={() => {
                  reset({ body: postBody });
                  setIsEditingPost(false);
                }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className={`bg-brand text-white hover:bg-brand-800 focus:ring focus:ring-brand-200 focus:ring-opacity-50 rounded-lg py-2 px-4`}
              >
                Save
              </Button>
            </div>
          </form>
        ) : (
          <p className="px-5 py-3 text-sm text-slate-600">{postBody}</p>
        )}
        {sharedPost && (
          <article className="mx-4 mb-4 overflow-hidden rounded-xl border border-gray-200">
            <header className="flex items-center gap-3 p-3">
              <Avatar className="size-9 shrink-0">
                <Avatar.Image
                  src={sharedPost.user.photo}
                  alt={sharedPost.user.name}
                  className="object-cover"
                />
              </Avatar>
              <div className="min-w-0">
                <p className="truncate text-sm font-google-bold text-brand-900">
                  {sharedPost.user.name}
                </p>
                <p className="text-xs text-slate-500">
                  {formatPostTime(sharedPost.createdAt)}
                </p>
              </div>
            </header>
            <p className="px-3 pb-3 text-sm text-slate-600">
              {sharedPost.body}
            </p>
            {sharedPost.image && (
              <img
                src={sharedPost.image}
                alt={sharedPost.body || `Post by ${sharedPost.user.name}`}
                className="max-h-[590px] min-h-64 w-full object-cover"
              />
            )}
          </article>
        )}
        {postImage && (
          <img
            src={postImage}
            alt={postBody || `Post by ${post.user.name}`}
            className="max-h-[590px] min-h-64 w-full object-cover"
          />
        )}
      </div>
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3 text-sm text-slate-600">
        <PostLikesModal likes={likes} />

        <span>
          {post.commentsCount}{" "}
          {post.commentsCount === 1 ? "comment" : "comments"}
        </span>
      </div>

      <div className="grid grid-cols-3 px-2 py-1">
        <Button
          type="button"
          className={`w-full flex cursor-pointer items-center justify-center gap-2 rounded-lg py-3 text-sm font-google-bold  ${liked ? "bg-brand-50  text-brand" : " bg-transparent hover:bg-slate-50 text-slate-600 "}`}
          onClick={handleLike}
        >
          <ThumbsUp className="size-5" />
          Like
        </Button>
        <Button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setShowComments((isVisible) => {
              console.log("Previous visibility:", isVisible);
              return !isVisible;
            });
          }}
          className="flex  bg-transparent hover:bg-slate-50 text-slate-600 cursor-pointer items-center justify-center gap-2 rounded-lg py-3 text-sm font-google-bold text-slate-600 hover:bg-slate-50"
        >
          <Comment className="size-5" />
          Comment
        </Button>
        <SharePostModal post={post} onShare={handleShare} />
      </div>

      {showComments && (
        <CommentsSection
          currentUser={post.user}
          onAddComment={onAddComment}
          onDeleteComment={onDeleteComment}
          onEditComment={onEditComment}
          comments={commentContent}
          loading={loading}
          numberOfComments={
            page.current <= numberOfComments &&
            commentContent.length < post.commentsCount
          }
          onLoadMore={loadMoreComments}
        />
      )}
    </article>
  );
}

export default PostCard;
