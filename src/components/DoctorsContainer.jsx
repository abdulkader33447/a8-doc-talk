import React, { useState } from "react";
import DoctorsCard from './DoctorsCard'

const DoctorsContainer = ({ doctors }) => {
  // console.log(doctors);

  const [displayDoctors,setDisplayDoctors]=useState([])


  return (
    <div className="py-14 sm:w-10/12 w-11/12 mx-auto">
      <h1 className="text-center lg:text-4xl md:-text-3xl text-2xl font-bold">Our Best Doctors</h1>
      <p className="text-center text-gray-600">Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>

     <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5">
     {
        doctors.map((doctor)=><DoctorsCard key={doctor.id} doctor={doctor}/>)
      }
     </div>
      {/* <h1>Doctors : {doctors.length}</h1> */}
    </div>
  );
};

export default DoctorsContainer;
