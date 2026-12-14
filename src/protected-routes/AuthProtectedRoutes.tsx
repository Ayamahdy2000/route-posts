import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.tsx";
function AuthProtectedRoutes({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const {token} = useContext(AuthContext);


  useEffect(() => {
    if (token) {
      navigate("/feeds", { replace: true });
    }
  }, [token]);

  return  <>{children}</>;
}

export default AuthProtectedRoutes;
