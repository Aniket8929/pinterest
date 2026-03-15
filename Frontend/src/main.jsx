import AuthcontextProvider from "./context/Authcontext.jsx";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Profile from "./pages/Profile.jsx";
import PinDetails from "./pages/PinDetails.jsx";
import AuthForm from "./Auth/AuthForm.jsx";
import CreatePin from "./pages/CreatePin.jsx";
import Applayout from "./layout/Applayout.jsx";
import Settings from "./pages/settings.jsx";
const router = createBrowserRouter([
  {
    path: "/",
    element: <Applayout />,
    children: [
      {
        path: "",
        index: true,
        element: <Home />,
      },
      {
        path: "profile",
        element: <Profile />,
      },
      {
        path: "pin/:id",
        element: <PinDetails />,
      },
      {
        path: "create-pin",
        element: <CreatePin />,
      },

      {
        path: "settings",
        element: <Settings/>
      }
    ],
  },
  {
    path: "/auth",
    element: <AuthForm />,
  },
]);

createRoot(document.getElementById("root")).render(
  <AuthcontextProvider>
    <RouterProvider router={router} />
  </AuthcontextProvider>,
);
