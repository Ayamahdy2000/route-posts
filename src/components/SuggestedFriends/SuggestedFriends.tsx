import { useState, useEffect } from "react";
import { Button } from "@heroui/react";
import SuggestedUserSkeleton from "./SuggestedUserSkeleton";
import { PersonPlus, Persons } from "@gravity-ui/icons";
import SearchPeople from "../Search/Search";
import { getSuggestedUsers } from "../../services/followers.services";
import type { SuggestedUser } from "../../types/user.types";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import SuggestedFriendCard from "./SuggestedFriendCard";
function SuggestedFriends() {
  const [users, setUsers] = useState<SuggestedUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const fetchSuggestedUsers = async () => {
    try {
      const response = await getSuggestedUsers();
      setUsers(response.data.suggestions);
    } catch (error) {
      console.error("Failed to fetch profile posts:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSuggestedUsers();
  }, []);

  return (
    <aside className="bg-white w-full  rounded-2xl  border border-slate-200 p-4 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Persons className="size-5 text-brand-500" />

          <h2 className="text-lg font-google-bold text-slate-800">
            Suggested Friends
          </h2>
        </div>

        <span className="bg-slate-100 text-slate-600 text-xs font-google-bold rounded-full px-3 py-1">
          {users.length}
        </span>
      </div>

      <div className="mb-4">
        <SearchPeople />
      </div>

      <div className="flex flex-col hidden lg:block gap-3 space-y-3">
        {isLoading
          ? [0, 1, 2, 3, 4].map((key) => <SuggestedUserSkeleton key={key} />)
          : users.map((user) => (
              <SuggestedFriendCard key={user._id} user={user} />
            ))}
      </div>

      <div className="lg:hidden w-full min-w-0 max-w-full overflow-hidden">
        {isLoading ? (
          <div className="flex gap-3">
            <SuggestedUserSkeleton />
          </div>
        ) : (
          <Swiper
            className=""
            spaceBetween={10}
            slidesPerView={1}
            breakpoints={{
              768: {
                slidesPerView: 3,
              },
              560:{
                slidesPerView: 2,
              }
            }}
          >
            {users.map((user) => (
              <SwiperSlide key={user._id} >
                <SuggestedFriendCard user={user} />
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>

      {users.length > 5 && (
        <Button className="w-full mt-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 font-google-bold hover:bg-slate-100">
          View more
        </Button>
      )}
    </aside>
  );
}

export default SuggestedFriends;
