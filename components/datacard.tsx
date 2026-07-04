import { FlightData } from "@/app/actions";
import BackButton from "./backbtn";

interface DataCardProps {
  data: FlightData,
  setForm: Function,
  setData: Function
}




export default function DataCard({ data, setForm, setData }: DataCardProps) {


  const getStatusStyles = (status: string) => {
    switch (status.toLowerCase()) {
      case "scheduled":
        return "bg-yellow-500/20 border-yellow-500/50 text-yellow-300";
      case "landed":
        return "bg-green-500/20 border-green-500/50 text-green-300";
      case "in the air": // 'active' mapped to this
        return "bg-blue-500/20 border-blue-500/50 text-blue-300";
      case "cancelled":
        return "bg-red-500/20 border-red-500/50 text-red-300";
      case "incident":
        return "bg-orange-500/20 border-orange-500/50 text-orange-300";
      case "diverted":
        return "bg-purple-500/20 border-purple-500/50 text-purple-300";
      default:
        return "bg-gray-500/20 border-gray-500/50 text-gray-300";
    }
  };

  const formatTime = (isoString: string | null) => {
    if (!isoString) return "N/A";
    return new Date(isoString).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const formatDate = (date : string) => {
    const words : string[] = date.split("-");

    const year = words[0];
    const month = words[1];
    const day = words[2];

    return {
      year: year,
      month: month,
      day: day
    }

  };

  const formattedDate = formatDate(data.flightDate);

  return (
    <div className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl text-white">
      {/* Header: Flight Number & Status */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-sm font-medium text-blue-300 uppercase tracking-widest">Flight</h2>
          <p className="text-4xl font-bold">{data.flightNumber}</p>
          <p className="text-l font-light">{formattedDate.day}/{formattedDate.month}/{formattedDate.year}</p>
        </div>
        <div className={`px-4 py-1.5 rounded-full border text-sm font-semibold ${getStatusStyles(data.status)}`}>
          {data.status}
        </div>
        
      </div>

      {/* Main Grid: Departure & Arrival */}
      <div className="grid grid-cols-2 gap-8">
        {/* Departure */}
        <div className="space-y-1">
          <p className="text-sm text-gray-300">Departure</p>
          <p className="text-2xl font-semibold">{data.departure}</p>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-wider text-gray-400 bg-white/10 px-1.5 py-0.5 rounded">Scheduled</span>
            <p className="text-sm font-medium text-white">{formatTime(data.scheduledDeparture)}</p>
          </div>
        </div>

        {/* Arrival */}
        <div className="space-y-1">
          <p className="text-sm text-gray-300">Arrival</p>
          <p className="text-2xl font-semibold">{data.arrival}</p>
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-wider text-gray-400 bg-white/10 px-1.5 py-0.5 rounded">Scheduled</span>
            <p className="text-sm font-medium text-white">{formatTime(data.scheduledArrival)}</p>
          </div>
        </div>
      </div>
    </div>



  );
}