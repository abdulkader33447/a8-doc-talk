import React from "react";

const DoctorsCard = ({ doctor }) => {
  console.log(doctor);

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
        <figure className="p-7">
          <img className=" rounded-lg" src={image} alt="Shoes" />
        </figure>
        <div className="card-body">
          <div className="flex justify-start">
            <div>
              <p className="text-[#09982F] w-auto bg-[#09982F]/10 px-4 border border-[#09982F]/30 rounded-full mr-5 badge-secondary">
                Available
              </p>
            </div>
            <div>
              <p className="text-[#176AE5] bg-[#176AE5]/10 border border-[#176AE5]/20 px-4 rounded-full badge-secondary">
                {experience} Experience
              </p>
            </div>
          </div>

          <h2 className="card-title text-2xl font-bold">{name}</h2>
          <p className="text-gray-600">{education}</p>
          <p className="border border-dashed border-gray-400"></p>
          <h1 className="text-gray-600">® Reg No:{registration_number}</h1>
          <div className="card-actions justify-end">
            <div className="badge badge-outline">Fashion</div>
            <div className="badge badge-outline">Products</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorsCard;
