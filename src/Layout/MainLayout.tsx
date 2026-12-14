
import {  Outlet } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar.tsx";

function MainLayout() {
  return (
    <>
      <div className="bg-gray-50 min-h-screen">
        <Navbar  />
        <Outlet />
      </div>
    </>
  );
}

export default MainLayout;
