import { useCallback, useEffect, useRef, useState } from "react";
import { Spinner } from "@heroui/react";
import { getPosts } from "../../services/posts.services";
import type { Post } from "../../types/posts.types";
import PostCard from "../PostCard/PostCard";
import { useNavigate } from "react-router";
import CreatePost from "../CreatePost/CreatePost";
import PostCardSkeleton from "../PostCard/PostCardSkeleton";
function ProfilePosts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef(0);
  const isLoadingRef = useRef(false);
  const hasMoreRef = useRef(true);
  const navigate = useNavigate();
  const fetchPosts = useCallback(async () => {
    if (isLoadingRef.current || !hasMoreRef.current) return;

    isLoadingRef.current = true;
    setIsLoading(true);

    try {
      const nextPage = pageRef.current + 1;
      const response = await getPosts("me", nextPage);
      const nextPosts: Post[] = response.data.posts;
      const { currentPage, numberOfPages } = response.meta.pagination;

      pageRef.current = currentPage;
      setPosts((currentPosts) => [...currentPosts, ...nextPosts]);

      const hasMorePosts = currentPage < numberOfPages;
      hasMoreRef.current = hasMorePosts;
      setHasMore(hasMorePosts);
    } catch (error) {
      console.error("Failed to fetch profile posts:", error);
    } finally {
      isLoadingRef.current = false;
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchPosts();
  }, [fetchPosts]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (
      !sentinel ||
      isLoading ||
      !hasMore ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          void fetchPosts();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMore, isLoading, fetchPosts]);

  return (
    <>
      <CreatePost
        onPostCreated={() => {
          pageRef.current = 0;
          setPosts([]);

          void fetchPosts();
        }}
      />
      <div>
        {posts.map((post) => (
          <PostCard
            key={post._id}
            post={post}
           
          />
        ))}
        {isLoading && posts.length === 0 && (
          <>
            {[0, 1].map((key) => (
              <PostCardSkeleton key={key} />
            ))}
          </>
        )}
        {hasMore && (
          <div ref={sentinelRef}>{isLoading && <PostCardSkeleton />}</div>
        )}
      </div>
    </>
  );
}

export default ProfilePosts;
