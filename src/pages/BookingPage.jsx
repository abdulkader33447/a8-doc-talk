import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { getStoredAppointment } from "../utility/addToDB";
import { BarChart, Line } from "recharts";

const BookingPage = () => {
  const [bookingList, setBookingList] = useState([]);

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

    setBookingList(convertedStoredBooking);
  }, [data]);

console.log(bookingList.name);

  return (
    <div className="my-7">
      <div className="bg-white rounded-xl">
        <BarChart width={800} height={500}>
          <Line></Line>
        </BarChart>
      </div>
      <div>
        <h1 className="text-2xl font-semibold text-center mb-2">
          My Today Appointments
        </h1>
        <p className="text-center">
          Our platform connects you with verified, experienced doctors across
          various specialties — all at your convenience.
        </p>
      </div>
      <h1>Bookings {bookingList.length}</h1>
    </div>
  );
};

export default BookingPage;
