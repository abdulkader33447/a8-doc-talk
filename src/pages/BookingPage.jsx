import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { getStoredAppointment } from "../utility/addToDB";
import { BarChart, Line } from "recharts";

const BookingPage = () => {
  const [bookingList, setBookingList] = useState([]);
  // console.log(bookingList);

  const data = useLoaderData();
  // console.log(data);

  useEffect(() => {
    const storedBookingData = getStoredAppointment();
    // console.log(storedBookingData);

    const convertedStoredBooking = storedBookingData.map((id) => parseInt(id));
    // console.log(convertedStoredBooking);

    const myAppointmentsBookList = data.filter((appointment) =>
      convertedStoredBooking.includes(appointment.id)
    );
    // console.log(myAppointmentsBookList);

    setBookingList(myAppointmentsBookList);
  }, [data]);
  // console.log(bookingList);

  // const bookedDoctor = bookingList.map((appointment)=>appointment.id)

  const handleCancelAppointment = () => {
    console.log("hello cancel");
  };

  return (
    <div className="my-7 sm:w-10/12 max:w-11/12 mx-auto">
      {/* <div className="bg-white sm:block hidden">
        <BarChart
          className="border chart border-amber-300"
          width={300}
          height={500}
        >
          <Line></Line>
        </BarChart>
      </div> */}
      <div>
        <h1 className="text-2xl font-semibold text-center mb-2">
          My Today Appointments
        </h1>
        <p className="text-center">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience.
        </p>
      </div>

      <div>
        {bookingList.map((appointment) => (
          <div key={appointment.id} className="bg-white rounded-xl p-4 my-5">
            <h2 className="text-xl font-medium">{appointment.name}</h2>
            <h2 className="text-black">
              Speciality :{" "}
              <span className="text-gray-500">{appointment.speciality}</span>
            </h2>
            <p className="border border-dashed border-gray-300 my-4"></p>
            <div className="flex sm:flex-row flex-col gap-2 sm:justify-between my-5">
              <p>{appointment.education}</p>
              <p>Appointment Fee : {appointment.fee}</p>
            </div>
            <button
              onClick={handleCancelAppointment}
              className="text-[#FF0000] cursor-pointer  rounded-full w-full p-2 text-center sm:text-xl text-lg hover:bg-[#FF0000]/10 hover:text-[#FF0000] border hover:border-[#FF0000]/50"
            >
              Cancel Appointment
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookingPage;
