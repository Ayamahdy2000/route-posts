import { Outlet, Navigate } from "react-router";
import surface from "../assets/images/surface.jfif";
import route from "../assets/images/route.svg";
function AuthLayout() {
  const token = localStorage.getItem("token");
  if (token) {
    return <Navigate to="/feeds" replace />;
  }
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-12">
      <div
        style={{ backgroundImage: `url(${surface})` }}
        className="bg-cover bg-center bg-no-repeat p-8 h-full lg:col-span-7 relative overflow-hidden "
      >
        <div className="pointer-events-none absolute inset-0 bg-brand-950/35" />
        <img src={route} alt="Route" className="h-8 brightness-0 invert" />
        <div className="flex flex-col justify-center  h-full lg:absolute inset-0 z-10 px-8 mt-16 lg:mt-0 pb-16 lg:pb-0">
          <div className="text-brand-300 font-google-bold border-brand-300 mb-4 inline-block w-max text-white rounded-full border px-3 py-1 text-sm ">
            <span className="bg-brand-400 rounded-full w-2 h-2 inline-block mr-2 animate-ping "></span>{" "}
            48.2k exploring now
          </div>
          <h1 className="text-4xl font-google-bold text-white">
            Find your path. <br /> Connect your
            <span className=" text-brand-300"> world.</span>
          </h1>
          <p className="mt-4 max-w-md text-lg font-google-regular text-gray-300">
            create moments, follow real-time journeys, and build meaningful
            circles with creators and explorers across the globe. LM
          </p>
        </div>
      </div>
      <div className="bg-white p-8 lg:col-span-5 max-w-3xl lg:max-w-full mx-auto ">
        <Outlet />
      </div>
    </div>
  );
}

export default AuthLayout;
