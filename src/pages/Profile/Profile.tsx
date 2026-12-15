import ProfilePosts from "../../components/Profile/ProfilePosts";
import ProfileInfo from "../../components/Profile/ProfileInfo";
import surface from "../../assets/images/surface.jfif";
import {  useContext } from "react";
import { UserDataContext } from "../../context/UserDataContext.tsx";
import { updateImage } from "../../services/profile.services";
import { isAxiosError } from "axios";
import { Bounce, ToastContainer, toast } from "react-toastify";
import ProfileHeader from "../../components/Profile/ProfileHeader";
import type { User } from "../../types/user.types"; 
function Profile() {
  const { user, setUser } = useContext(UserDataContext);
  const handleImageUpload = async (file: File) => {
    try {
      const response = await updateImage(file);
      setUser((prevUser : User | null) =>
        prevUser ? { ...prevUser, photo: response.data.photo } : null,
      );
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
    return null;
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
