// import { toast } from "react-toastify";


export const getStoredAppointment = () => {
  const storedDataSTR = localStorage.getItem("bookingList");

  if (storedDataSTR) {
    const storedBookingData = JSON.parse(storedDataSTR);
    return storedBookingData;
  } else {
    return [];
  }
};

export const removeFromStoredDB = (id) => {
  const storedBookingData = getStoredAppointment();

  const updatedBookingData = storedBookingData.filter(
    (storedId) => parseInt(storedId) !== parseInt(id)
  );
 

  localStorage.setItem("bookingList", JSON.stringify(updatedBookingData));
  // console.log("Removed from localStorage:", id);
};

// export const removeFromStoredDB = (id) => {
//   const storedBookingData = getStoredAppointment();

//   if (storedBookingData.includes(id)) {
//     const updatedBookingData = storedBookingData.filter(
//       (storedId) => storedId !== parseInt(id)
//     );

//     localStorage.setItem("bookingList", JSON.stringify(updatedBookingData));
    
//   }
// };
