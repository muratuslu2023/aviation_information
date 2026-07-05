'use server'


const statusLabels: Record<string, string> = {
    scheduled: "Scheduled",
    active: "In the Air",
    landed: "Landed",
    cancelled: "Cancelled",
    incident:  "Incident",
    diverted: "Diverted"
};

export interface FlightData{
    flightNumber: string,
    status: string,
    departure: string,
    arrival: string,
    scheduledDeparture: string,
    actualDeparture: string,
    scheduledArrival: string,
    actualArrival: string,
    flightDate: string
};

function extractAirlineCode(flightCode : string) : string{
    for(let i : number = 0; i < flightCode.length; i++){
        const char = flightCode.charAt(i);
        if (char >= '0' && char <= '9') {
            return flightCode.slice(0, i);
        }
    }
    return "";
}

function extractFlightNumber(flightCode : string) : string{
    let start_index = 0;
    for(let i : number = 0; i < flightCode.length; i++){
        const char = flightCode.charAt(i);
        if(char >= '0' && char <= '9'){
            start_index = i;
            break;
        }
    }

    if(start_index == 0)
        return "";

    return flightCode.slice(start_index);
}





export async function searchFlight(formData: FormData, isFlight: boolean, flightsOffset : Number, isArrival : Boolean) : Promise<FlightData[]>{
    const searchCode = formData.get("flightQuery") as string;
    const APIKey = process.env.API_KEY;
    
    if(isFlight){
        const airlineCode = extractAirlineCode(searchCode);
        const flightNumber = extractFlightNumber(searchCode);
        const url = `https://api.aviationstack.com/v1/flights?access_key=${APIKey}&airline_iata=${airlineCode}&flight_number=${flightNumber}`;
        const response = await fetch(url);
        const result = await response.json();

        return result.data.map((flight : any) => ({
            flightNumber: airlineCode + flightNumber,
            status: statusLabels[flight.flight_status],
            departure: flight.departure.airport,
            arrival: flight.arrival.airport,
            scheduledDeparture: flight.departure.scheduled,
            actualDeparture: flight.departure.actual,
            scheduledArrival: flight.arrival.scheduled,
            actualArrival: flight.arrival.actual,
            flightDate: flight.flight_date
        }));
    }else{
        const airportCode = searchCode;
        const iataStr = isArrival ? "arr_iata" : "dep_iata";
        const url = `https://api.aviationstack.com/v1/flights?access_key=${APIKey}&${iataStr}=${airportCode}&offset=${flightsOffset}&limit=10`;
        const response = await fetch(url);
        const result = await response.json();

        
        return result.data.map((flight : any) => ({
            flightNumber: flight.flight.iata,
            status: statusLabels[flight.flight_status],
            departure: flight.departure.airport,
            arrival: flight.arrival.airport,
            scheduledDeparture: flight.departure.scheduled,
            actualDeparture: flight.departure.actual,
            scheduledArrival: flight.arrival.scheduled,
            actualArrival: flight.arrival.actual,
            flightDate: flight.flight_date
        }))

    }
}