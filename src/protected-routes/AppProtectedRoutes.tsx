import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.tsx";

function AppProtectedRoutes({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const {token} = useContext(AuthContext);

  useEffect(() => {
    if (!token) {
      navigate("/auth/login", { replace: true });
    }
  }, [token]);

  return <>{children}</>;
}

export default AppProtectedRoutes;
