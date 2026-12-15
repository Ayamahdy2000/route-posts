import { createContext, useContext, useState, useEffect } from "react";
import { GetProfile } from "../services/profile.services";
import type { User } from "../types/user.types";
import { AuthContext } from "./AuthContext.tsx";
import type { Dispatch, SetStateAction } from "react";

type UserDataContextType = {
  user: User | null;
  setUser: Dispatch<SetStateAction<User | null>>;
};

export const UserDataContext = createContext<UserDataContextType>({
  user: null,
  setUser: () => {},
});

const UserDataProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const { token } = useContext(AuthContext);

  const fetchUser = async () => {
    const user = await GetProfile();
    setUser(user.data.user);
  };
  useEffect(() => {
    if (token) {
      fetchUser();
    } else {
      setUser(null);
    }
  }, [token]);

  return (
    <UserDataContext.Provider value={{ user, setUser }}>
      {children}
    </UserDataContext.Provider>
  );
};
export default UserDataProvider;
