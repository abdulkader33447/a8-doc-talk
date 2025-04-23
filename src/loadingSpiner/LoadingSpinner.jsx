import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="fixed sm:top-10 top-5 sm:left-10 left-5 sm:bottom-10 bottom-5 sm:right-10 right-5 w-full h-full flex justify-center items-center  z-50">
    <div className="animate-spin rounded-full sm:h-40 h-20 sm:w-40 w-20 border-t-8 border-bottom-8 border-blue-700" />
  </div>
  );
};

export default LoadingSpinner;