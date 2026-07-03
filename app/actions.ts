'use server'

enum FlightStatuses{
    DEPARTURED,
    ON_FLIGHT,
    LANDED,
    CANCELLED,
    DELAYED
};


export interface FlightData{
    flightNumber: string,
    status: FlightStatuses,
    departure: string,
    arrival: string;
    scheduledDeparture: string;
    actualDeparture: string; 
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





export async function searchFlight(formData: FormData, isFlight: boolean){
    const searchCode = formData.get("flightQuery") as string;
    const APIKey = process.env.API_KEY;


    if(isFlight){
        const airlineCode = extractAirlineCode(searchCode);
        const flightNumber = extractFlightNumber(searchCode);
        const url = `https://api.aviationstack.com/v1/flights?access_key=${APIKey}&airline_iata=${airlineCode}&flight_number=${flightNumber}`;
        const response = await fetch(url);
        const result = await response.json();

        

    }

    return {flightNumber: "string",
    status: "string",
    departure: "string",
    arrival: "string",
    scheduledDeparture: "string",
    actualDeparture: " "};

}