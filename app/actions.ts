'use server'




export async function searchFlight(formData: FormData){
    const query = formData.get("flightQuery") as string;

    console.log(query);

    return {flightNumber: "string",
    status: "string",
    departure: "string",
    arrival: "string",
    scheduledDeparture: "string",
    actualDeparture: " "};

}