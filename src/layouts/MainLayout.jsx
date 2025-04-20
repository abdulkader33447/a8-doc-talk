import React from "react";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const MainLayout = () => {
  return (
    <div className="bg-[#EFEFEF]">
      <Navbar />
      <h1>main</h1>
      <Outlet />
      <Footer />
    </div>
  );
};

export default MainLayout;
