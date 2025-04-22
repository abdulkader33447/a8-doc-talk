import React from "react";
import { Outlet } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


const MainLayout = () => {
  return (
    <div className="bg-[#EFEFEF]">
      <Navbar />
      <div className="min-h-[calc(100vh-288px)]">
      <Outlet />
      </div>
      
      <Footer />
    </div>
  );
};

export default MainLayout;
