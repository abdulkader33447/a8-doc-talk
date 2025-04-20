import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import ErrorPage from "../pages/ErrorPage";
import Home from "../pages/Home";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Home />,
        hydrateFallbackElement: (
          <p>
            <span className="loading loading-bars loading-xl"></span>
          </p>
        ),
        loader: () => fetch("../doctors.json"),
      },
    ],
  },
]);
