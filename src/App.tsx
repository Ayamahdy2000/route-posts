import { StrictMode } from "react";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import ChangePassword from "./pages/ChangePassword/ChangePassword.tsx";
import NotFound from "./pages/ErrorPages/NotFound.tsx";
import SavedPosts from "./pages/SavedPosts/SavedPosts.tsx";

import AuthLayout from "./Layout/AuthLayout.tsx";
import SignUp from "./pages/auth/SignUp.tsx";
import Feeds from "./pages/Feeds/Feeds.tsx";
import Login from "./pages/auth/Login.tsx";
import MainLayout from "./Layout/MainLayout.tsx";
import Profile from "./pages/Profile/Profile.tsx";
import PostPage from "./pages/Posts/Post.tsx";
import AppProtectedRoutes from "./protected-routes/AppProtectedRoutes.tsx";
import AuthProtectedRoutes from "./protected-routes/AuthProtectedRoutes.tsx";

const router = createBrowserRouter(
  [
    {
      path: "/auth",
      element: (
        <AuthProtectedRoutes>
          <AuthLayout />
        </AuthProtectedRoutes>
      ),
      children: [
        {
          index: true,
          element: <Navigate to="login" replace />,
        },
        {
          path: "login",
          element: <Login />,
        },
        {
          path: "signup",
          element: <SignUp />,
        },
      ],
    },
    {
      path: "/",
      element: (
        <AppProtectedRoutes>
          <MainLayout />
        </AppProtectedRoutes>
      ),
      children: [
        {
          index: true,
          element: <Navigate to="feeds" replace />,
        },
        {
          path: "feeds",
          element: <Feeds />,
        },
        {
          path: "profile",
          element: <Profile />,
        },
        {
          path: "saved-posts",
          element: <SavedPosts />,
        },
        {
          path: "posts/:postId",
          element: <PostPage />,
        },
        {
          path: "change-password",
          element: <ChangePassword />,
        },
        {
          path: "*",
          element: <NotFound />,
        },
      ],
    },
  ],
  {
    basename: "/route-posts",
  },
);

function App() {
  return (
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  );
}

export default App;
