import { createContext, useState } from "react";
type AuthContextType = {
  token: string | null;
  setToken: (token: string | null) => void;
};
export const AuthContext = createContext<AuthContextType>({
  token: null,
  setToken: () => {},
});
function AuthContextProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<(string | null)>(localStorage.getItem("token"));
  return (
    <AuthContext.Provider value={{ token ,setToken }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContextProvider;