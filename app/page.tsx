'use client'


import { Search } from "lucide-react";
import { ChangeEvent, useState, SubmitEvent } from "react";
import { searchFlight } from "./actions";
import DataCard from "@/components/datacard";
import ErrorCard from "@/components/error";
import ToggleSelector from "@/components/togglebtn";

export default function Home() {

  const [isInputEmpty, setInputEmpty] = useState<Boolean>(false);
  const [isLoading, setLoading] = useState<Boolean>(false);
  const [flightData, setFlightData] = useState<any>(null);
  const [isForm, setForm] = useState<Boolean>(true);
  const [isFlightNum, setIsFlightNum] = useState<Boolean>(true);

  const handleInputChange = (e : ChangeEvent<HTMLInputElement>) => {
    e.target.value = e.target.value.toUpperCase();
  };

  const handleSubmit = async (e : SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    let submissionData : string = formData.get("flightQuery")?.toString() as string;
    submissionData = submissionData.trim();
    formData.set("flightQuery", submissionData);
    if(submissionData.length == 0){
      setInputEmpty(true);
    } else{
      setInputEmpty(false);
      setLoading(true);
      const result = await searchFlight(formData, isFlightNum.valueOf());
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
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-white tracking-tight drop-shadow-[0_4px_6px_rgba(0,0,0,0.8)] mb-6 md:mb-8 text-center px-4">Aviation Information Service</h1>

        {isForm && (<form className="flex flex-col items-center w-full max-w-2xl"
        onSubmit={handleSubmit}>
          <div className="relative w-full group">
            
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none z-10">
                <Search className="w-5 h-5 text-white/70" />
            </div>
            
            <input
              name="flightQuery"
              type="text"
              className="w-full py-4 pl-12 pr-4 text-lg text-white placeholder-white/70 bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
              placeholder={isFlightNum ? "Enter flight number" : "Enter IATA airport code"}
              onChange={handleInputChange}
              autoComplete="off"
            />


          </div>

            <ToggleSelector isFlightNumber={isFlightNum} setIsFlightNumber={setIsFlightNum}/>
          { isInputEmpty && (<ErrorCard/>)}


          <button 
            type="submit"
            className="mt-6 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-full shadow-lg border border-blue-400 transition-all cursor-pointer"
          >
            Search Flight
          </button>
        </form>)}

        
      {isLoading && <p className="text-white mt-8">Searching...</p>}
      
      {!isLoading && !isForm && (
        <div className="mt-8 w-full max-w-2xl max-h-[60vh] overflow-y-auto space-y-4">
          <DataCard data={flightData} setForm={setForm} setData={setFlightData}/>
          <DataCard data={flightData} setForm={setForm} setData={setFlightData}/>
          <DataCard data={flightData} setForm={setForm} setData={setFlightData}/>
          <DataCard data={flightData} setForm={setForm} setData={setFlightData}/>
          <DataCard data={flightData} setForm={setForm} setData={setFlightData}/>

        </div>
      )}
        
      </div>


    </section>
    
    </>
  );
}
