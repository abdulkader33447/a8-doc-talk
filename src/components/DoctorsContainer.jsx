import React, { useEffect, useState } from "react";
import DoctorsCard from "./DoctorsCard";

const DoctorsContainer = ({ doctors }) => {
  // console.log(doctors);

  const [displayDoctors, setDisplayDoctors] = useState([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (showAll) {
      setDisplayDoctors(doctors);
    } else {
      setDisplayDoctors(doctors.slice(0, 6));
    }
  }, [doctors, showAll]);

  return (
    <div className="py-14 sm:w-10/12 w-11/12 mx-auto">
      <h1 className="text-center lg:text-4xl md:-text-3xl text-2xl font-bold">
        Our Best Doctors
      </h1>
      <p className="text-center text-gray-600 mb-3">
        Our platform connects you with verified, experienced doctors across
        various specialties — all at your convenience. Whether it's a routine
        checkup or urgent consultation, book appointments in minutes and receive
        quality care you can trust.
      </p>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5">
        {displayDoctors.map((doctor) => (
          <DoctorsCard key={doctor.id} doctor={doctor} />
        ))}
      </div>
      <div className="text-center mt-5 ">
        <button
          onClick={() => {
            setShowAll((prev) => !prev);
            if (showAll) window.scroll(0, 1000);
          }}
          className="btn bg-[#176AE5] text-white rounded-full sm:text-lg sm:w-65"
        >
          <span>{showAll ? "View Less" : "View All Doctors"}</span>
        </button>
      </div>
    </div>
  );
};

export default DoctorsContainer;
