import { useContext,createContext, useState, useEffect } from "react";
import { fetchCars } from "./http";

//1. létrehozzuk a kontextet
const AutoContext = createContext(null)

//2.Kell neki egy szolgáltató
export const AutoProvider = ({children}) => {
    const [autok, setAutok] = useState([])

    useEffect(() => {
        async function getAutok() {
            const data = await fetchCars()
            setAutok(data)
        }
        getAutok()
    },[])

    return (
        <AutoProvider.Provider value = {{autok,setAutok}}>
            {children}
        </AutoProvider.Provider>
    )
}

//3. Készitünk egy saját hook-ot (nem kötelező)
export const useAuto = () => {
  const context = useContext(AutoContext)
  return context
}

//nemtudom ezt hogyan kéne használni és nekem ilyen statem csak az app.jsx-be van csak