import { useContext,createContext,useState } from "react";

export const weatherContext = createContext()

export function WeatherProvider({children}){
    const [unit,setUnit] = useState('Units')
    const values = {
        'unitState':{unit,setUnit}
    }
    return(
        <weatherContext.Provider value={values}>
            {children}
        </weatherContext.Provider>
    )
}