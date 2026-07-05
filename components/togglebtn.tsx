import { useState } from 'react';


interface ToggleSelectorProps{
    isFlightNumber: Boolean,
    setIsFlightNumber: Function,
    toggle1: string,
    toggle2: string
};


const ToggleSelector = ({isFlightNumber, setIsFlightNumber, toggle1, toggle2} : ToggleSelectorProps) => {

  return (
    <div className="flex items-center justify-center p-1 bg-gray-900/50 backdrop-blur-md rounded-full border border-gray-700 w-64 shadow-lg mx-auto mt-4">
      <button
        onClick={() => setIsFlightNumber(true)}
        type='button'
        className={`flex-1 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
          isFlightNumber 
            ? 'bg-blue-600 text-white shadow-md' 
            : 'text-gray-400 hover:text-white'
        } cursor-pointer`}
      >
        {toggle1}
      </button>
      <button
        onClick={() => setIsFlightNumber(false)}
        type='button'
        className={`flex-1 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
          !isFlightNumber 
            ? 'bg-blue-600 text-white shadow-md' 
            : 'text-gray-400 hover:text-white'
        } cursor-pointer`}
      >
        {toggle2}
      </button>
    </div>
  );
};

export default ToggleSelector;