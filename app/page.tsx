'use client'


import { Search } from "lucide-react";
import { ChangeEvent, useState, SubmitEvent } from "react";
import { searchFlight } from "./actions";
import DataCard from "@/components/datacard";

export default function Home() {

  const [isInputEmpty, setInputEmpty] = useState<Boolean>(false);
  const [isLoading, setLoading] = useState<Boolean>(false);
  const [flightData, setFlightData] = useState<any>(null);
  const [isForm, setForm] = useState<Boolean>(true);

  const handleInputChange = (e : ChangeEvent<HTMLInputElement>) => {
    e.target.value = e.target.value.toUpperCase();
  };

  const handleSubmit = async (e : SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    let submissionData : string = formData.get("flightQuery")?.toString() as string;
    submissionData = submissionData.trim();
    if(submissionData.length == 0){
      setInputEmpty(true);
    }else{
      setInputEmpty(false);
      setLoading(true);
      const result = await searchFlight(formData);
      setFlightData(result);
      setLoading(false);
      setForm(false);
    }

  };

  return (
    <>
    <section className="flex flex-col items-center justify-center min-h-screen px-4">
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/70 z-0"></div>
      <div className="relative z-10 flex flex-col items-center w-full">
        <h1 className="text-6xl md:text-7xl font-serif text-white tracking-tight drop-shadow-[0_4px_6px_rgba(0,0,0,0.8)] mb-8">Aviation Information Service</h1>

        {isForm && (<form className="flex flex-col items-center w-full max-w-2xl"
        onSubmit={handleSubmit}>
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
              <Search className="w-5 h-5 text-gray-300" />
            </div>
            <input
              name="flightQuery"
              type="text"
              className="w-full py-4 pl-12 pr-4 text-lg text-white placeholder-white/70 bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
              placeholder="Enter flight number or IATA code"
              onChange={handleInputChange}
              autoComplete="off"
            />
          </div>

          { isInputEmpty && (<div 
    className="w-full mt-4 p-3 flex items-center gap-3 text-red-200 bg-red-900/30 border border-red-500/50 backdrop-blur-md rounded-xl shadow-lg transition-all"
  >
    <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
    <span className="text-sm font-medium">
      Please enter a valid flight number or airport code.
    </span>
  </div>)}


          <button 
            type="submit"
            className="mt-6 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-full shadow-lg border border-blue-400 transition-all cursor-pointer"
          >
            Search Flight
          </button>
        </form>)}

        
      {isLoading && <p className="text-white mt-8">Searching...</p>}
      
      {!isLoading && !isForm && (
        <div className="mt-8 w-full max-w-2xl">
          <DataCard data={flightData} setForm={setForm} setData={setFlightData}/>
        </div>
      )}
        
      </div>


    </section>
    
    </>
  );
}
