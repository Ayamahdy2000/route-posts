import { ThumbsUp } from "@gravity-ui/icons";
import { Avatar, Button, Modal, Spinner } from "@heroui/react";
import { useState } from "react";
import { getLikesByPostId } from "../../services/posts.services";
import type { PostLikes } from "../../types/posts.types";

function PostLikesModal({ id , likesCount }: { id: string; likesCount: number } ) {
  const [likes, setLikes] = useState<PostLikes[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const fetchLikes = async () => {
    if (!id) return;

    try {
      setIsLoading(true);

      const data = await getLikesByPostId(id, 1);
      setLikes(data.data.likes);
    } catch (error) {
      console.error("Failed to fetch likes:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpen = async () => {
    setIsOpen(true);
    await fetchLikes();
  };

  return (
    <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
      <Button
        onClick={(event) => {
          event.stopPropagation();
          void handleOpen();
        }}
        type="button"
        isDisabled={likesCount === 0 && !isLoading}
        className="flex cursor-pointer bg-transparent items-center px-0 justify-center gap-2 rounded-lg py-3 text-sm font-google-bold text-slate-600 hover:bg-slate-50"
      >
        <span className="bg-brand text-white w-6 h-6 flex items-center justify-center rounded-full">
          <ThumbsUp className="size-3 inline-block" />
        </span>
        {likesCount} {likesCount === 1 ? "like" : "likes"}
      </Button>

      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />

            <Modal.Header>
              <Modal.Heading>People who liked this post</Modal.Heading>
            </Modal.Header>

            <Modal.Body>
              {isLoading ? (
                <div className="flex justify-center py-6">
                  <Spinner />
                </div>
              ) : (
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
              )}
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}

export default PostLikesModal;