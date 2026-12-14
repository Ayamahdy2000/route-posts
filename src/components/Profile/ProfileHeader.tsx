import type { User } from "../../types/user.types";
import AvatarUploader from "../AvatarUploader/AvatarUploader";

type ProfileHeaderProps = {
  user: User;
  handleImageUpload: (file: File) => void | Promise<void>;
};

function ProfileHeader({ user, handleImageUpload }: ProfileHeaderProps) {
  return (
    <>
      <div className="relative h-max z-10  max-w-7xl mx-auto px-4 ">
        <div className="bg-white relative rounded-xl -mt-24 flex flex-col p-4 md:p-8 shadow-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6  ">
            <div className="flex flex-col items-center md:items-start">
              <div className="-mt-16 mb-3">
                <AvatarUploader
                  initialImage={user?.photo}
                  onImageChange={handleImageUpload}
                />
              </div>

              <div className="flex flex-col items-center md:items-start">
                <p className="font-google-bold text-xl lg:text-3xl text-brand-900">
                  {user?.name}
                </p>

                <p className="text-slate-600 text-sm font-google-regular mt-1">
                  @{user?.username}
                </p>
              </div>
            </div>
            <div className="flex gap-8 justify-center md:justify-end">
              <div className="pr-4 border-r border-gray-200 flex flex-col items-center">
                <p className="text-brand-900 text-xl font-google-bold">
                  {user?.followersCount}
                </p>
                <p className="text-slate-600 text-sm">Followers</p>
              </div>

              <div className="flex flex-col items-center">
                <p className="text-brand-900 text-xl font-google-bold">
                  {user?.followingCount}
                </p>
                <p className="text-slate-600 text-sm">Following</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default ProfileHeader;
