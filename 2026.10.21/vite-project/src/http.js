export async function fetchCars() {
    const response = await fetch(`http://localhost:3000/autok`)
    const responseData = await response.json()

    if(!response.ok){
        throw new Error(response.status + " - Failed to fetch")
    }

    return responseData.cars
}

export async function addCar(car){
    const response = await fetch("http://localhost:3000/uj-autok",{
        method: "POST",
        body: JSON.stringify({car: car}),
        headers:{
            "Content-Type":"application/json"
        }
    })

    const responseData = await response.json()

    if(!response.ok){
        throw new Error("Failed to update cars.")
    }
    return responseData.message
}


export async function deleteCar(rendszam){
    const response = await fetch(`http://localhost:3000/autok/${rendszam}`,{
        method: "DELETE"
    })

    const responseData = await response.json()

    if(!response.ok){
        throw new Error("Failed to delete car.")
    }
    return responseData.message
}
