import React, { useState } from "react";
import { useLoaderData } from "react-router";

import DoctorsContainer from "../components/DoctorsContainer";
import Hero from "../components/Hero";

const Home = () => {
  // data receive
  const data = useLoaderData();
  // console.log(data)

  // const [doctors,setDoctors]=useState()
  return (
    <div>
      <Hero/>
      <DoctorsContainer data={data} />
    </div>
  );
};

export default Home;
