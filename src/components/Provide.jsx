import React from "react";
import successDoctorImg from "../assets/success-doctor.png";
import successReviewImg from "../assets/success-review.png";
import successPatientsImg from "../assets/success-patients.png";
import successStuffsImg from "../assets/success-staffs.png";
import CountUp from "react-countup";

const Provide = () => {
  return (
    <div className="mb-16 sm:w-10/12 w-11/12 mx-auto">
      <div>
        <h1 className="text-2xl font-semibold text-center">
          We Provide Best Medical Services
        </h1>
        <p className="text-gray-500 text-center my-3">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience.{" "}
        </p>
      </div>
      <div className="grid w-full mx-auto lg:grid-cols-4 md:grid-cols-2 grid-cols-1 sm:gap-10 gap-5">
        <div className="bg-white pt-11 px-10 rounded-xl sm:w-[350px] h-70">
          <img src={successDoctorImg} alt="" />
          <h1 className="text-5xl my-4 font-bold"><CountUp start={0} end={199} duration={30.75}/>+
            </h1>
          <p className="text-gray-500 text-xl">Total Doctors</p>
        </div>
        <div className="bg-white pt-11 px-10 rounded-xl sm:w-[350px] h-70">
          <img src={successReviewImg} alt="" />
          <h1 className="text-5xl my-4 font-bold"><CountUp start={0} end={476} duration={30.75} />+</h1>
          <p className="text-gray-500 text-xl">Total Reviews</p>
        </div>
        <div className="bg-white pt-11 px-10 rounded-xl sm:w-[350px] h-70">
          <img src={successPatientsImg} alt="" />
          <h1 className="text-5xl my-4 font-bold"><CountUp start={0} end={1900} duration={30.75}/>+</h1>
          <p className="text-gray-500 text-xl">Patients</p>
        </div>
        <div className="bg-white pt-11 px-10 rounded-xl sm:w-[350px] h-70">
          <img src={successStuffsImg} alt="" />
          <h1 className="text-5xl my-4 font-bold"><CountUp start={0} end={300} duration={30.75}/>+</h1>
          <p className="text-gray-500 text-xl">Total Stuffs</p>
        </div>
      </div>
    </div>
  );
};

export default Provide;
