import ProfilePosts from "../../components/Profile/ProfilePosts";
import ProfileInfo from "../../components/Profile/ProfileInfo";
import surface from "../../assets/images/surface.jfif";
import { useEffect, useState } from "react";
import { GetProfile } from "../../services/profile.services";
import { Spinner } from "@heroui/react";
import type { User } from "../../types/user.types";
import type { Post } from "../../types/posts.types";
import { updateImage } from "../../services/profile.services";
import { isAxiosError } from "axios";
import { Bounce, ToastContainer, toast } from "react-toastify";
import ProfileHeader from "../../components/Profile/ProfileHeader";
function Profile() {
  const addPost = (post: Post) => {
    console.log("Post added:", post);
  };
  const [user, setUser] = useState<User | null>(null);

  const fetchUser = async () => {
    const user = await GetProfile();
    setUser(user.data.user);
  };
  useEffect(() => {
    fetchUser();
  }, []);
  const handleImageUpload = async (file: File) => {
    try {
      const response = await updateImage(file);
      toast.success("Image Changed", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        theme: "light",
        transition: Bounce,
      });
      fetchUser();
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(error.response?.data.message, {
          position: "top-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Bounce,
        });
      }
    }
  };
  if (!user) {
    return ;
  }
  return (
    <>
      <div className="">
        <ToastContainer />
        <div
          style={{ backgroundImage: `url(${surface})` }}
          className="bg-cover bg-center bg-no-repeat h-[200px] w-full relative"
        />
        <ProfileHeader user={user} handleImageUpload={handleImageUpload} />
        <div className="max-w-7xl mx-auto grid min-h-screen grid-cols-1 lg:grid-cols-12 gap-6 mt-6 px-4 ">
          <div className="lg:col-span-4">
            <ProfileInfo user={user} />
          </div>

          <div className="lg:col-span-8">
            <ProfilePosts />
          </div>
        </div>
      </div>
    </>
  );
}
export default Profile;
