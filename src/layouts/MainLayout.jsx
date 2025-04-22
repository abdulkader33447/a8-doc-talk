import React from "react";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Provide from "../components/Provide";

const MainLayout = () => {
  return (
    <div className="bg-[#EFEFEF]">
      <Navbar />
      <div className="min-h-[calc(100vh-288px)]">
      <Outlet />
      </div>
      <Provide/>
      <Footer />
    </div>
  );
};

export default MainLayout;
