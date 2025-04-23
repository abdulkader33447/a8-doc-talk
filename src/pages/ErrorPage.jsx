import React from "react";
import Navbar from "../components/Navbar";
import errorImg from "../assets/404-error-medical-professional-1024x683.jpg";
import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="bg-[#EFEFEF] text-center">
      <Navbar />
      <img className="w-fit mx-auto" src={errorImg} alt="" />
      <button className="btn bg-[#176AE5] text-white rounded-full hover:border-[#176AE5] hover:bg-[#176AE5]/15 hover:text-[#176AE5]  mt-7">
        <Link to="/">Go to home page</Link>
      </button>
    </div>
  );
};

export default ErrorPage;
