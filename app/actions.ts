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
    actualArrival: string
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





export async function searchFlight(formData: FormData, isFlight: boolean) : Promise<FlightData>{
    const searchCode = formData.get("flightQuery") as string;
    const APIKey = process.env.API_KEY;
    
    if(isFlight){
        const airlineCode = extractAirlineCode(searchCode);
        const flightNumber = extractFlightNumber(searchCode);
        console.log(airlineCode);
        console.log(flightNumber);
        const url = `https://api.aviationstack.com/v1/flights?access_key=${APIKey}&airline_iata=${airlineCode}&flight_number=${flightNumber}`;
        const response = await fetch(url);
        const result = await response.json();

        return {
            flightNumber: airlineCode + flightNumber,
            status: statusLabels[result.data[0].flight_status],
            departure: result.data[0].departure.airport,
            arrival: result.data[0].arrival.airport,
            scheduledDeparture: result.data[0].departure.scheduled,
            actualDeparture: result.data[0].departure.actual,
            scheduledArrival: result.data[0].arrival.scheduled,
            actualArrival: result.data[0].arrival.actual
        };


    }else{

    }
    throw new Error("Flight not found");
}