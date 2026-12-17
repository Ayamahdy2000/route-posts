import { Comment as CommentIcon } from "@gravity-ui/icons";
import { Spinner } from "@heroui/react";
import type { PostUser, PostComment } from "../../types/posts.types";
import CommentComposer from "./CommentComposer";
import CommentItem from "./CommentItem";

type CommentsSectionProps = {
  currentUser: PostUser;
  comments: PostComment[];
  isLoading: boolean;
  numberOfComments: boolean;
  onAddComment?: (content: string, image?: File) => void;
  onDeleteComment: (commentId: string) => void;
  onEditComment: (commentId: string, content: string) => Promise<boolean>;
  onLoadMore?: () => void;
};

function CommentsSection({
  currentUser,
  comments,
  isLoading = true,
  numberOfComments = false,
  onAddComment,
  onDeleteComment,
  onEditComment,
  onLoadMore,
}: CommentsSectionProps) {
  return (
    <section className="border-t border-slate-200 bg-slate-50 p-3 sm:p-5">
      {comments.length > 0 ? (
        <div className="py-4">
          {comments.map((comment) => (
            <CommentItem
              key={comment._id}
              comment={comment}
              onDelete={onDeleteComment}
              onEdit={onEditComment}
            />
          ))}
        </div>
      ) : !isLoading ? (
        <div className="mt-3 flex min-h-56 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 text-center">
          <span className="mb-4 flex size-16 items-center justify-center rounded-full bg-blue-50 text-blue-500">
            <CommentIcon className="size-7" />
          </span>
          <h3 className="text-lg font-google-bold text-slate-900">
            No comments yet
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            Be the first to comment.
          </p>
        </div>
      ) : null}

      {numberOfComments && !isLoading && (
        <p
          className="cursor-pointer text-sm text-brand-600"
          onClick={onLoadMore}
        >
          View More Comments
        </p>
      )}
      {isLoading && (
        <Spinner
          className="mx-auto flex justify-center items-center mt-2"
          size="xl"
        />
      )}
      <div className="mt-4">
        <CommentComposer user={currentUser} onSubmit={onAddComment} />
      </div>
    </section>
  );
}

export default CommentsSection;
