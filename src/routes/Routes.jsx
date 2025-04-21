import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import ErrorPage from "../pages/ErrorPage";
import Home from "../pages/Home";
import BookingPage from "../pages/BookingPage";
import BlogsPage from "../pages/BlogsPage";
import ContactPage from "../pages/ContactPage";
import DoctorDetailPage from "../pages/DoctorDetailPage";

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
      {
        path: "/booking",
        Component: BookingPage,
        hydrateFallbackElement: (
          <p>
            <span className="loading loading-bars loading-xl"></span>
          </p>
        ),
      },
      {
        path: "/blogs",
        Component: BlogsPage,
      },
      {
        path: "/contact",
        Component: ContactPage,
      },
      {
        path: "/doctorDetail/:id",
        hydrateFallbackElement: (
          <p>
            <span className="loading loading-bars loading-xl"></span>
          </p>
        ),
        loader: () => fetch("../doctors.json"),
        element: <DoctorDetailPage />,
      },
    ],
  },
]);
