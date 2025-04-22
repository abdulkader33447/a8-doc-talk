import React, { useState } from "react";
import { useLoaderData } from "react-router";

import DoctorsContainer from "../components/DoctorsContainer";
import Hero from "../components/Hero";
import Provide from "../components/Provide";


const Home = () => {
  // data receive
  const data = useLoaderData();
  // console.log(data)

  const [doctors, setDoctors] = useState(data);

  // const [doctors,setDoctors]=useState()
  return (
    <div>
      <Hero />
      <DoctorsContainer doctors={doctors} />
      <Provide/>
    </div>
  );
};

export default Home;
