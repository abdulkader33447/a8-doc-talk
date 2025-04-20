import React from "react";

const DoctorsContainer = ({ data }) => {
  console.log(data);
  return (
    <div>
      <h1>Doctors : {data.length}</h1>
    </div>
  );
};

export default DoctorsContainer;
