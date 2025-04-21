import React from "react";
import { NavLink, Link } from "react-router";

const DoctorsCard = ({ doctor }) => {
  // console.log(doctor);

  const {
    designation,
    education,
    experience,
    fee,
    id,
    image,
    name,
    registration_number,
    speciality,
    workplace,
  } = doctor;
  return (
    <div>
      <div className="card bg-base-100 ">
        <figure className="sm:p-7 p-3">
          <img className=" rounded-lg" src={image} alt="Shoes" />
        </figure>
        <div className="card-body">
          <div className="flex justify-start">
            <div>
              <p className="text-[#09982F] w-auto bg-[#09982F]/10 sm:px-4 px-2 border border-[#09982F]/30 rounded-full mr-5 badge-secondary">
                Available
              </p>
            </div>
            <div>
              <p className="text-[#176AE5] bg-[#176AE5]/10 border border-[#176AE5]/20 sm:px-4 px-2 rounded-full badge-secondary">
                {experience} Experience
              </p>
            </div>
          </div>

          <h2 className="card-title text-2xl font-bold">{name}</h2>
          <p className="text-gray-600 text-xl">{education}</p>
          <p className="text-lg font-medium text-[#066aff]">
            Speciality : {speciality}
          </p>
          <p className="border border-dashed border-gray-400"></p>
          <h1 className="text-gray-600 text-xl">
            ® Reg No:{registration_number}
          </h1>
          <div className="card-actions justify-center">
            <Link
              to={`/doctorDetail/${id}`}
              className="btn w-full text-[#176AE5] border border-[#176AE5] hover:bg-[#176AE5] hover:text-white rounded-full text-xl"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorsCard;
