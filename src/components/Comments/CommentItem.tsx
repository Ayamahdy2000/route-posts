import {
  Pencil,
  TrashBin,
  EllipsisVertical,
} from "@gravity-ui/icons";
import type { PostComment } from "../../types/posts.types";
import { Button, Dropdown, Label, Avatar,TextArea } from "@heroui/react";
import { useState } from "react";
import { useForm } from "react-hook-form";

type CommentItemProps = {
  comment: PostComment;
  onDelete: (commentId: string) => void;
  onEdit: (commentId: string, content: string, image?: File) => Promise<boolean>;
};

function CommentItem({ comment, onDelete, onEdit }: CommentItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<{ content: string }>({
    defaultValues: { content: comment.content },
  });
  const { _id } = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user")!)
    : {};

  const submitEdit = async ({ content }: { content: string } ,) => {
    const trimmedContent = content.trim();
    if (!trimmedContent) return;

    if (await onEdit(comment._id, trimmedContent)) {
      setIsEditing(false);
    }
  };

  const formatCommentTime = (date: string) => {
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

  return (
    <article className="flex items-start gap-2.5">
      <Avatar className="mt-1 size-10 shrink-0">
        <Avatar.Image
          src={comment.commentCreator.photo}
          alt={comment.commentCreator.name}
          className="object-cover"
        />
      </Avatar>

      <div className="w-full flex-1">
        <div className="flex justify-between items-start gap-2">
          <div className="w-full rounded-2xl bg-slate-100 px-4 py-3">
            <p className="text-sm font-google-bold leading-5 text-slate-900">
              {comment.commentCreator.name}
            </p>
            <p className="text-xs leading-5 text-slate-500">
              @{comment.commentCreator.username}
              <span className="px-1">·</span>
              {formatCommentTime(comment.createdAt)}
            </p>
            {isEditing && (
              <form className="mt-2 w-full" onSubmit={handleSubmit(submitEdit)}>
                <TextArea  
                  aria-label="Edit comment"
                  {...register("content" )}
                  rows={2}
                  className="w-full resize-none rounded-lg border border-slate-300 bg-white p-2 text-sm text-slate-700 outline-none focus:border-brand"
                />
                <div className="mt-2 flex justify-end gap-2">
                  <Button
                    type="button"
                    size="sm"
                    className={`border border-brand text-brand bg-transparent hover:bg-brand-800 hover:text-white focus:ring focus:ring-brand-200 focus:ring-opacity-50 rounded-lg py-2 px-4`}
                    onPress={() => {
                      reset({ content: comment.content });
                      setIsEditing(false);
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    size="sm"
                    className={`bg-brand text-white hover:bg-brand-800 focus:ring focus:ring-brand-200 focus:ring-opacity-50 rounded-lg py-2 px-4`}
                   
                    isPending={isSubmitting}
                  >
                    Save
                  </Button>
                </div>
              </form>
            )}
            {!isEditing && (
              <div className="mt-1">
                <p className="whitespace-pre-wrap text-sm text-slate-700">
                  {comment.content}
                </p>
                {comment.image && (
                  <img
                    src={comment.image}
                    alt={`Image attached by ${comment.commentCreator.name}`}
                    className="mt-3 max-h-80 max-w-full rounded-xl object-cover"
                  />
                )}
              </div>
            )}
          </div>

          {comment.commentCreator._id === _id && (
          <Dropdown>
            <Button
              isIconOnly
              aria-label="Menu"
              variant="secondary"
              className="cursor-pointer"
            >
              <EllipsisVertical className="outline-none" />
            </Button>
            <Dropdown.Popover>
              <Dropdown.Menu
                onAction={(key) => {
                  if (key === "delete-comment") {
                    onDelete(comment._id);
                  } else if (key === "edit-comment") {
                    reset({ content: comment.content });
                    setIsEditing(true);
                  }
                }}
              >
                <Dropdown.Section>
                  <Dropdown.Item id="edit-comment" textValue="Edit file">
                    <div className="flex h-8 items-center justify-center pt-px">
                      <Pencil className="size-4 shrink-0 text-muted" />
                    </div>
                    <div className="flex flex-col">
                      <Label>Edit </Label>
                    </div>
                  </Dropdown.Item>
                </Dropdown.Section>
                <Dropdown.Section>
                  <Dropdown.Item
                    id="delete-comment"
                    textValue="Delete comment"
                    variant="danger"
                  >
                    <div className="flex h-8 items-center justify-center pt-px">
                      <TrashBin className="size-4 shrink-0 text-danger" />
                    </div>
                    <div className="flex flex-col">
                      <Label>Delete comment</Label>
                    </div>
                  </Dropdown.Item>
                </Dropdown.Section>
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown>
         )}
        </div>

        <div className="mt-2 pl-1 text-sm text-slate-500">
          <span>{formatCommentTime(comment.createdAt)}</span>
          
        </div>
      </div>
    </article>
  );
}

export default CommentItem;
