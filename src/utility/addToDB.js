import { toast } from "react-toastify";

export const getStoredAppointment = () => {
  const storedDataSTR = localStorage.getItem("bookingList");

  if (storedDataSTR) {
    const storedBookingData = JSON.parse(storedDataSTR);
    return storedBookingData;
  } else {
    return [];
  }
};

export const addToStoredDB = (id) => {
  const storedBookingData = getStoredAppointment();

  if (storedBookingData.includes(id)) {
    toast.warn("Already booked !", {
      position: "top-right",
    });
    return false;
  } else {
    storedBookingData.push(id);
    // console.log(storedBookingData);
    const data = JSON.stringify(storedBookingData);
    localStorage.setItem("bookingList", data);
    toast.success("You successfully book a appointment");
    
    return true;
  }


  
};

// export { addToStoredDB };
