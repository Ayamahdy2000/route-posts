import type { SuggestedUser } from "../../types/user.types";
import { Avatar, Button } from "@heroui/react";
import { PersonPlus } from "@gravity-ui/icons";

function SuggestedFriendCard({ user }: { user: SuggestedUser }) {
  return (
    <div className="border border-slate-200 rounded-2xl p-3 transition-all hover:border-brand-200">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <Avatar className="size-12 shrink-0">
            <Avatar.Image
              src={user.photo}
              alt={user.name}
              className="object-cover"
            />
          </Avatar>

          <div className="min-w-0">
            <p className="text-sm font-google-bold text-slate-800 truncate">
              {user.name}
            </p>

            <p className="text-xs text-slate-500 truncate">@{user.username}</p>
          </div>
        </div>

        <Button
          size="sm"
          className="shrink-0 rounded-full font-google-bold bg-brand-50 text-brand-500 hover:bg-brand-100"
        >
          <PersonPlus className="size-4" />
          Follow
        </Button>
      </div>

      <div className="mt-3">
        <span className="inline-block bg-slate-100 text-slate-500 text-xs rounded-full px-2.5 py-1">
          {user.followersCount ?? 0} followers
        </span>
      </div>
    </div>
  );
}

export default SuggestedFriendCard;
