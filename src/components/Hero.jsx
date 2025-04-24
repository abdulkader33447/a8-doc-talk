import React from "react";
import heroImgOne from "../assets/Frame 2087325956.png";

const Hero = () => {
  return (
    <div className="sm:w-11/12 w-11/12 my-5 mx-auto bg-gradient-to-b from-[#EFEFEF] to-[#FFFFFF] sm:p-10 p-1 rounded-xl border-3 border-white">
      <div className="lg:w-[1100px] mx-auto sm:gap-5 gap-4 flex flex-col  items-center justify-center">
        <h1 className="text-center lg:text-5xl md:-text-4xl text-3xl font-bold">
          Dependable Care, Backed by Trusted Professionals.
        </h1>
        <p className="text-center text-gray-600">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience. Whether it's a routine
          checkup or urgent consultation, book appointments in minutes and
          receive quality care you can trust.
        </p>
        <div className="flex items-center justify-center mb-7 md:flex-col lg:flex-con xl:flex-row gap-5 flex-col">
          <input
            className="bg-white border-1 border-[#181818]/15 rounded-full md:w-[550px] lg:w-[650px] w-65 py-2 px-5 focus:outline-none"
            type="text"
            placeholder="Search any doctor..."
          />
          <button className="btn w-30 rounded-full bg-[#176AE5] text-white font-bold">
            Search Now
          </button>
        </div>
      </div>

      <div className="flex xl:flex-row md:flex-col flex-col gap-5 items-center justify-center sm:w-10/12 w-11/12 mx-auto">
        <img className="md:w-10/12 w-full " src={heroImgOne} alt="" />
        <img className="md:w-10/12 sm:block hidden" src={heroImgOne} alt="" />
      </div>
    </div>
  );
};

export default Hero;
