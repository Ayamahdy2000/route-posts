import { useLocation } from "react-router-dom";
import { toast, Bounce } from "react-toastify";
import { Tabs } from "@heroui/react";
import { Sparkles, Book, Globe, BookmarkFill } from "@gravity-ui/icons";
import CreatePost from "../../components/CreatePost/CreatePost";
import PostCard from "../../components/PostCard/PostCard";
import { useCallback, useEffect, useRef, useState } from "react";
import { Spinner } from "@heroui/react";
import { getAllPosts } from "../../services/posts.services";
import type { Post } from "../../types/posts.types";
import { useNavigate } from "react-router";
import SuggestedFriends from "../../components/SuggestedFriends/SuggestedFriends";
import PostCardSkeleton from "../../components/PostCard/PostCardSkeleton";
function Feeds() {
  const location = useLocation();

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
      const response = await getAllPosts(nextPage);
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

  useEffect(() => {
    if (location.state?.from === "login" || location.state?.from === "signup") {
      toast.success("Welcome to your account!", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        theme: "light",
        transition: Bounce,
      });

      window.history.replaceState({}, document.title);
    }
  }, [location]);

  return (
    <>
      <div className="grid grid-cols-12 gap-4 max-w-7xl p-4 mx-auto mt-12">
        <div className="col-span-4 hidden lg:block">
          <SuggestedFriends />
        </div>
        <div className="col-span-12 lg:col-span-8 ">
          <CreatePost
            onPostCreated={() => {
              pageRef.current = 0;
              setPosts([]);
              void fetchPosts();
            }}
          />
          <div className=" lg:hidden w-full min-w-0 max-w-3xl mx-auto mb-4">
            <SuggestedFriends />
          </div>
          <div>
            {posts.map((post) => (
              <PostCard key={post._id} post={post} />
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
        </div>
      </div>
    </>
  );
}

export default Feeds;
