interface DataCardProps {
  data: {
    flightNumber: string;
    status: string;
    departure: string;
    arrival: string;
    scheduledDeparture: string;
    actualDeparture: string;
  },
  setForm: Function,
  setData: Function
}

export default function DataCard({ data, setForm, setData }: DataCardProps) {
  return (
    <div className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl text-white">
      {/* Header: Flight Number & Status */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-sm font-medium text-blue-300 uppercase tracking-widest">Flight</h2>
          <p className="text-4xl font-bold">{data.flightNumber}</p>
        </div>
        <div className="px-4 py-1.5 rounded-full bg-green-500/20 border border-green-500/50 text-green-300 text-sm font-semibold">
          {data.status.toUpperCase()}
        </div>
        <button
            onClick={() => {
                setForm(true);
                setData(null);
            }}
            className="mb-6 flex items-center gap-2 text-white/70 hover:text-white transition-colors cursor-pointer" >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>Back to Search</button>
      </div>

      {/* Main Grid: Departure & Arrival */}
      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-1">
          <p className="text-sm text-gray-300">Departure</p>
          <p className="text-2xl font-semibold">{data.departure}</p>
          <p className="text-xs text-gray-400">{data.scheduledDeparture}</p>
        </div>
        
        <div className="space-y-1">
          <p className="text-sm text-gray-300">Arrival</p>
          <p className="text-2xl font-semibold">{data.arrival}</p>
          <p className="text-xs text-gray-400">Scheduled</p>
        </div>
      </div>

      {/* Decorative footer */}
      <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center text-xs text-gray-400">
        <span>Actual Departure: {data.actualDeparture}</span>
        <span className="text-blue-300 font-medium cursor-pointer hover:underline">View Live Map</span>
      </div>
    </div>
  );
}