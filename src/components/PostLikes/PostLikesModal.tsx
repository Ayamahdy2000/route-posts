import { ThumbsUp } from "@gravity-ui/icons";
import { Avatar, Button, Modal } from "@heroui/react";
import type { PostLikes } from "../../types/posts.types";

type PostLikesModalProps = {
  likes: PostLikes[];
};

function PostLikesModal({ likes }: PostLikesModalProps) {
  return (
    <Modal>
      <Button
        onClick={(event) => event.stopPropagation()}
        type="button"
        isDisabled={likes.length === 0}
        aria-label={`View ${likes.length} people who liked this post`}
        className="flex cursor-pointer bg-transparent items-center px-0 justify-center gap-2 rounded-lg py-3 text-sm font-google-bold text-slate-600 hover:bg-slate-50 "
      >
        <span className="bg-brand text-white w-6 h-6 flex items-center justify-center rounded-full">
          <ThumbsUp className="size-3 inline-block " />
        </span>
        {likes.length} {likes.length === 1 ? "like" : "likes"}
      </Button>

      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>People who liked this post</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <ul className="max-h-80 space-y-2 overflow-y-auto">
                {likes.map((user) => (
                  <li
                    key={user._id}
                    className="flex items-center gap-3 rounded-lg p-2"
                  >
                    <Avatar className="size-10 shrink-0">
                      <Avatar.Image
                        src={user.photo}
                        alt={user.name}
                        className="object-cover"
                      />
                    </Avatar>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-google-bold text-slate-900">
                        {user.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        @{user.username}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}

export default PostLikesModal;
