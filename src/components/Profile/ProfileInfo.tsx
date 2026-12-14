import type { User } from "../../types/user.types";
function ProfileInfo({ user }: { user: User }) {
  if (!user) return null;
  return (
    <>
      <div className="bg-white  rounded-lg  h-max p-4 md:p-8 shadow-lg ">
        <h3 className="text-xl font-google-bold text-brand-900 ">
          Personal Details & Bio
        </h3>
     
        <div className=" space-y-2 mt-4">
          <p className="text-sm text-slate-600 font-google-regular">Full Name: {user?.name}</p>
          <p className="text-sm text-slate-600 font-google-regular">Username: {user?.username}</p>
          <p className="text-sm text-slate-600 font-google-regular">Email: {user?.email}</p>
          <p className="text-sm text-slate-600 font-google-regular">
            Date of Birth:{" "}
            {new Date(user?.dateOfBirth).toLocaleDateString("en-US", {
              day: "numeric",
              year: "numeric",
              month: "long",
            })}
          </p>
          <p className="text-slate-600 text-sm font-google-regular">
            Joined on:{" "}
            {new Date(user?.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
            })}
          </p>
        </div>
      </div>
    </>
  );
}

export default ProfileInfo;
