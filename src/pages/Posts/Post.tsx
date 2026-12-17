import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import PostCardSkeleton from "../../components/PostCard/PostCardSkeleton";

import PostCard from "../../components/PostCard/PostCard";
import { getPostById } from "../../services/posts.services";
import type { Post } from "../../types/posts.types";
function PostPage() {
  const { postId } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fetchPost = async () => {
    if (!postId) return;
    setIsLoading(true);
    try {
      const data = await getPostById(postId);

      setPost(data.data.post);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    fetchPost();
  }, [postId]);

  return (
    <div className="flex justify-center mt-4">
      {isLoading && !post ? (
        <PostCardSkeleton />
      ) : (
        <PostCard post={post} isDetailsPage={true} />
      )}
    </div>
  );
}

export default PostPage;
