import { Skeleton } from "@heroui/react";

function PostCardSkeleton() {
  return (
    <article className="mb-4 w-full max-w-3xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm animate-pulse">
      {/* Header */}
      <header className="flex items-center justify-between gap-3 p-4">
        <div className="flex items-center gap-3">
          <Skeleton className="size-12 rounded-full" />

          <div className="flex flex-col gap-2">
            <Skeleton className="h-3.5 w-32 rounded-lg" />
            <Skeleton className="h-2.5 w-20 rounded-lg" />
          </div>
        </div>

        <Skeleton className="size-8 rounded-lg" />
      </header>

      <div className="px-5 py-3 space-y-2">
        <Skeleton className="h-3.5 w-full rounded-lg" />
        <Skeleton className="h-3.5 w-4/5 rounded-lg" />
        <Skeleton className="h-3.5 w-2/5 rounded-lg" />
      </div>

      <Skeleton className="h-72 sm:h-96 w-full rounded-none" />

      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3">
        <Skeleton className="h-3 w-24 rounded-lg" />
        <Skeleton className="h-3 w-20 rounded-lg" />
      </div>

      <div className="grid grid-cols-3 gap-2 px-3 py-3">
        <Skeleton className="h-9 rounded-lg" />
        <Skeleton className="h-9 rounded-lg" />
        <Skeleton className="h-9 rounded-lg" />
      </div>
    </article>
  );
}

export default PostCardSkeleton;
