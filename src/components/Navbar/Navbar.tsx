import route from "../../assets/images/route.svg";
import { ArrowRightFromSquare, Magnifier, HouseFill } from "@gravity-ui/icons";
import { Avatar, Dropdown, Label } from "@heroui/react";
import { AuthContext } from "../../context/AuthContext.tsx";
import { UserDataContext } from "../../context/UserDataContext.tsx";
import { useNavigate } from "react-router-dom";
import SearchPeople from "../Search/Search.tsx";
import { useState, useContext } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const [openSearch, setOpenSearch] = useState(false);
  const { setToken } = useContext(AuthContext);
  const {user} = useContext(UserDataContext);
  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <nav className="relative z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs py-4 px-4 ">
      <div className="flex justify-between max-w-7xl mx-auto items-center">
        <div className="flex gap-2 md:gap-4 items-center">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand to-brand-950 flex items-center justify-center shadow-md shadow-brand/20 relative overflow-hidden">
            <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-accent/30 blur-xs" />

            <img
              src={route}
              alt="Route"
              className="w-7 h-auto brightness-0 invert"
            />
          </div>

          <div className="hidden md:block">
            <p className="text-lg font-google-bold leading-[20px]">
              Route <span className="text-brand">Posts</span>
            </p>

            <span className="text-xs font-google-regular text-slate-400 ">
              Developer &amp; Creator Network
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1 sm:gap-1.5 bg-surface p-1 rounded-full border border-slate-200/90 relative">
          <NavLink
            to="/feeds"
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm  text-slate-600 shadow-2xs transition-all cursor-pointer"
          >
            <HouseFill /> Feeds
          </NavLink>
        </div>
        <div className="flex gap-4 items-center">
          {openSearch && (
            <div className="absolute inset-0 top-full ms-4 mt-2 md:relative md:mt-0 px-4 md:px-0">
              <SearchPeople />
            </div>
          )}
          <Magnifier
            className="size-5 text-muted cursor-pointer "
            onClick={() => setOpenSearch((prev) => !prev)}
          />
          <Dropdown>
            <Dropdown.Trigger className="rounded-full flex gap-2 items-center py-1 px-2 border border-slate-200/80">
              <Avatar>
                <Avatar.Image
                  alt={user?.name}
                  src={
                    user?.photo ||
                    "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg"
                  }
                  className="object-cover"
                />
              </Avatar>

              <p className="hidden md:inline text-xs font-google-bold text-slate-800">
                {user?.name}
              </p>
            </Dropdown.Trigger>

            <Dropdown.Popover placement="bottom end">
              <div className="px-3 pt-3 pb-1">
                <div className="flex items-center gap-2">
                  <Avatar size="sm">
                    <Avatar.Image
                      alt={user?.name}
                      src={
                        user?.photo ||
                        "https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg"
                      }
                      className="object-cover"
                    />
                  </Avatar>

                  <div className="flex flex-col gap-0">
                    <p className="text-sm leading-5 font-medium">
                      {user?.name}
                    </p>

                    <p className="text-xs leading-none text-muted">
                      {user?.username}
                    </p>
                  </div>
                </div>
              </div>

              <Dropdown.Menu>
                <Dropdown.Item
                  id="profile"
                  textValue="Profile"
                  onClick={() => navigate("/profile")}
                  className=""
                >
                  <Label>Profile</Label>
                </Dropdown.Item>
                 <Dropdown.Item
                  id="saved-posts"
                  textValue="Saved Posts"
                  onClick={() => navigate("/saved-posts")}
                  className=""
                >
                  <Label>Saved Posts</Label>
                </Dropdown.Item>
                <Dropdown.Item
                  id="change-password"
                  textValue="Change Password"
                  onClick={() => navigate("/change-password")}
                >
                  <Label>Change Password</Label>
                </Dropdown.Item>
                <Dropdown.Item
                  id="logout"
                  textValue="Logout"
                  variant="danger"
                  className="border-t border-slate-200/80 rounded-none"
                  onClick={handleLogout}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <Label>Log Out</Label>
                    <ArrowRightFromSquare className="size-3.5 text-danger" />
                  </div>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
