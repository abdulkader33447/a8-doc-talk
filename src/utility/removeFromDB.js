// export const getStoredAppointment = () => {
//   const storedDataSTR = localStorage.getItem("bookingList");

//   if (storedDataSTR) {
//     const storedBookingData = JSON.parse(storedDataSTR);
//     return storedBookingData;
//   } else {
//     return [];
//   }
// };

// const removeFromStoredDB = (id) => {
//   const storedBookingData = getStoredAppointment();

//   if (storedBookingData.includes(id)) {
//     const updatedBookingData = storedBookingData.filter(
//       (doctor) => doctor !== id
//     );

//   }
// };
