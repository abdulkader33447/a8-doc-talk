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
          <p className="text-center min-h-[calc(100vh-288px)]">
            <span className="loading loading-bars loading-xl"></span>
          </p>
        ),
        loader: () => fetch("../doctors.json"),
      },
      {
        path: "/booking",
        loader: () => fetch("../doctors.json"),
        Component: BookingPage,
        hydrateFallbackElement: (
          <p className="text-center min-h-[calc(100vh-288px)]">
            <span className="loading loading-bars loading-xl"></span>
          </p>
        ),
      },
      {
        path: "/blogs",
        Component: BlogsPage,
        hydrateFallbackElement: (
          <p className="text-center min-h-[calc(100vh-288px)]">
            <span className="loading loading-bars loading-xl"></span>
          </p>
        ),
      },
      {
        path: "/contact",
        Component: ContactPage,
        hydrateFallbackElement: (
          <p className="text-center min-h-[calc(100vh-288px)]">
            <span className="loading loading-bars loading-xl"></span>
          </p>
        ),
      },
      {
        path: "/doctorDetail/:id",
        hydrateFallbackElement: (
          <p className="text-center min-h-[calc(100vh-288px)]">
            <span className="loading loading-bars loading-xl"></span>
          </p>
        ),
        loader: () => fetch("../doctors.json"),
        element: <DoctorDetailPage />,
      },
      
    ],
  },
]);
