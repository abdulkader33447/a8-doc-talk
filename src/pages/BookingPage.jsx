import React, { useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router";
import { getStoredAppointment } from "../utility/addToDB";
// import { BarChart, Line } from "recharts";
import { removeFromStoredDB } from "../utility/removeFromDB";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
  Tooltip,
  XAxis,
  YAxis,
  LineChart,
} from "recharts";

const BookingPage = () => {
  const [bookingList, setBookingList] = useState([]);
  // console.log(bookingList);

  // const navigate = useNavigate();

  const data = useLoaderData() || [];
  // console.log(data);

  const chartData = bookingList.map((doctor) => ({
    name: doctor.name,
    fee: doctor.fee,
  }));
  // console.log(chartData);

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
  }, []);
  // console.log(bookingList);

  const handleCancelAppointment = (id) => {
    removeFromStoredDB(id);

    const updatedList = bookingList.filter((doctor) => doctor.id !== id);
    setBookingList(updatedList);
    console.log("hello cancel", id);
  };

  return (
    <div className="my-7 sm:w-10/12 max:w-11/12 mx-auto">
      {bookingList.length === 0 ? (
        <div className="text-center sm:py-35 p-10">
          <h1 className="sm:text-5xl text-2xl font-bold  text-center mb-2">
            No appointment yet
          </h1>
          <p className="text-center sm:text-xl">
            Go to home page and book a appointment
          </p>
          <button className="btn bg-[#176AE5] text-white rounded-full hover:border-[#176AE5] hover:bg-[#176AE5]/15 hover:text-[#176AE5]  mt-7">
            <Link to="/">Book an Appointment</Link>
          </button>
        </div>
      ) : (
        <div>
          <ResponsiveContainer width="100%" height={500}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Array type="monotony" />
              <Bar dataKey="fee" fill="#176AE5" />
            </BarChart>
          </ResponsiveContainer>
          <div>
            <h1 className="text-2xl font-semibold text-center mb-2">
              My Today Appointments
            </h1>
            <p className="text-center">
              Our platform connects you with verified, experienced doctors
              across various specialties — all at your convenience.
            </p>
          </div>

          <div>
            {bookingList.map((doctor) => (
              <div key={doctor.id} className="bg-white rounded-xl p-4 my-5">
                <h2 className="text-xl font-medium">{doctor.name}</h2>
                <h2 className="text-black">
                  Speciality :{" "}
                  <span className="text-gray-500">{doctor.speciality}</span>
                </h2>
                <p className="border border-dashed border-gray-300 my-4"></p>
                <div className="flex sm:flex-row flex-col gap-2 sm:justify-between my-5">
                  <p>{doctor.education}</p>
                  <p>Appointment Fee : {doctor.fee}tk</p>
                </div>
                <button
                  onClick={() => handleCancelAppointment(doctor.id)}
                  className="text-[#FF0000] cursor-pointer  rounded-full w-full p-2 text-center sm:text-xl text-lg hover:bg-[#FF0000]/10 hover:text-[#FF0000] border hover:border-[#FF0000]/50"
                >
                  Cancel Appointment
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingPage;

/**
 * <div>
              <h1 className="text-2xl font-semibold text-center mb-2">
                No appointment yet
              </h1>
              <p className="text-center">
                Go to home page and book a appointment
              </p>
            </div>
 */

/**
             * <div>
              <div>
                <h1 className="text-2xl font-semibold text-center mb-2">
                  My Today Appointments
                </h1>
                <p className="text-center">
                  Our platform connects you with verified, experienced doctors
                  across various specialties — all at your convenience.
                </p>
              </div>

              <div>
                {bookingList.map((doctor) => (
                  <div key={doctor.id} className="bg-white rounded-xl p-4 my-5">
                    <h2 className="text-xl font-medium">{doctor.name}</h2>
                    <h2 className="text-black">
                      Speciality :{" "}
                      <span className="text-gray-500">{doctor.speciality}</span>
                    </h2>
                    <p className="border border-dashed border-gray-300 my-4"></p>
                    <div className="flex sm:flex-row flex-col gap-2 sm:justify-between my-5">
                      <p>{doctor.education}</p>
                      <p>Appointment Fee : {doctor.fee}</p>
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
             */
