import React from "react";
import { useLoaderData, useParams } from "react-router";

const DoctorDetailPage = () => {
  const data = useLoaderData();
  // console.log(data);

  const { id } = useParams();
  // console.log(id);

  const singleDoctor = data.find((doctor) => doctor.id === parseInt(id));
  console.log(singleDoctor);

  const {
    designation,
    education,
    experience,
    fee,
    image,
    name,
    registration_number,
    speciality,
    workplace,
    availability,
  } = singleDoctor;

  return (
    <div className="sm:w-9/12 w-11/12 mx-auto mt-10">
      <div className="bg-white rounded-xl text-center sm:p-20 p-5">
        <h1 className="text-3xl font-medium">Doctor’s Profile Details</h1>
        <p className="text-gray-600">
          Lorem ipsum dolor sit amet consectetur. Sit enim blandit orci tortor
          amet ut. Suscipit sed est fermentum magna. Quis vitae tempus facilisis
          turpis imperdiet mattis donec dignissim volutpat.
        </p>
      </div>
      <div className="bg-white rounded-xl flex sm:flex-row  flex-col sm:p-10 p-5 gap-10 my-10">
        <div>
          <img className="rounded-xl lg:w-96" src={image} alt="" />
        </div>
        <div className="w-full">
          <h1 className="text-3xl font-semibold mb-3">{name}</h1>
          <h1 className="text-xl text-gray-500 mb-1">{education}</h1>
          <h1 className="text-xl text-gray-500 mb-3">{speciality}</h1>
          <h1 className="text-xl mb-3">
            Designation: <span className="text-gray-500">{designation}</span>
          </h1>
          <div className="mb-3">
            <h1 className="text-gray-500 text-xl">Working at </h1>
            <h1 className="text-xl font-medium">{workplace}</h1>
          </div>
          <p className="border border-dashed border-gray-400 my-4"></p>
          <h1 className="text-gray-600 text-xl mb-4">
            ® Reg No:{registration_number}
          </h1>
          <p className="border border-dashed border-gray-400 my-4"></p>
          <div className="flex sm:items-center sm:flex-row flex-wrap gap-2 my-5">Availability : 
            {
              singleDoctor.availability.map((day,index)=>(
                <span key={index} className="bg-[#FFA000]/10 rounded-full px-2 py-1 sm:w-auto w-fit border border-[#FFA000]/20 text-[#FFA000]"> {day}</span>
              ))
            }
          </div>
          <p>
            <span className="font-bold">Consultation Fee: </span>
            <span className="font-bold text-[#176AE5]">Taka :  {fee}</span> {" "}
            <span className=" text-gray-500">(incl. Vat)</span> <span className="text-[#176AE5]">Per consultation</span>
          </p>
        </div>
      </div>
    </div>
  );
};
export default DoctorDetailPage;
