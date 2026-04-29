import { useContext,createContext,useState } from "react";

export const weatherContext = createContext()

export function WeatherProvider({children}){
    const [temperature,settemperature] = useState('°')
    const [windSpeed,setWindSpeed] = useState('km/h')
    const [precipitation,setPrecipitation] = useState('mm')
    const [location,setLocation] = useState('')
    const [locations,setLocations] = useState([])
    const [latitude,setLatitude] = useState('')
    const [longitude,setLongitude] = useState('')
    const [countryLocation,setCountryLocation] = useState([])
    const [country,setCountry] = useState('Berlin, Germany')
    const [weatherStats,setWeatherStats] = useState(null)
    const values = {
        'temperatureState':{temperature,settemperature},
        'windSpeedState':{windSpeed,setWindSpeed},
        'precipitationState':{precipitation,setPrecipitation},
        'locationState':{location,setLocation},
        'locationsState':{locations,setLocations},
        'latitudeState':{latitude,setLatitude},
        'longitudeState':{longitude,setLongitude},
        'countryLocationState':{countryLocation,setCountryLocation},
        'countryState':{country,setCountry},
        'weatherStatState':{weatherStats,setWeatherStats}
    }
    return(
        <weatherContext.Provider value={values}>
            {children}
        </weatherContext.Provider>
    )
}