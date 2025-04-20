import React from 'react';
import Navbar from '../components/Navbar';
import errorImg from '../assets/404-error-medical-professional-1024x683.jpg'

const ErrorPage = () => {
  return (
    <div className='bg-[#EFEFEF]'>
      <Navbar/>
      <img className='w-fit mx-auto' src={errorImg} alt="" />
    </div>
  );
};

export default ErrorPage;