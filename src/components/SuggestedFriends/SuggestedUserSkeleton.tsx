import { Skeleton } from "@heroui/react";

function SuggestedUserSkeleton() {
  return (
    <div className="border border-slate-200 rounded-2xl p-3">
      <div className="flex  items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Skeleton className="size-12 rounded-full shrink-0" />

          <div className="flex flex-col gap-2">
            <Skeleton className="h-3.5 w-24 rounded-lg" />
            <Skeleton className="h-2.5 w-20 rounded-lg" />
          </div>
        </div>

        <Skeleton className="h-9 w-20 rounded-full shrink-0" />
      </div>

      <div className="mt-3">
        <Skeleton className="h-6 w-24 rounded-full" />
      </div>
    </div>
  );
}

export default SuggestedUserSkeleton;