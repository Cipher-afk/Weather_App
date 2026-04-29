import { useState,useContext, useEffect,useRef } from 'react'
import styles from './SubHeader.module.css'
import { weatherContext } from '../Contexts'
import { getGeoApi,getWeatherApi } from '../api'
import { getWeatherIcon } from './weatherUtils'


let weather = {
    drizzle:'src/assets/assets/images/icon-drizzle.webp',
    fog:'src/assets/assets/images/icon-fog.webp',
    cloudy:'src/assets/assets/images/icon-partly-cloudy.webp',
    rainy:'src/assets/assets/images/icon-rain.webp',
    snowy:'src/assets/assets/images/icon-snow.webp',
    stormy:'src/assets/assets/images/icon-storm.webp',
    sunny:'src/assets/assets/images/icon-sunny.webp',
    cloud:'src/assets/assets/images/icon-overcast.webp'
}


function InputField(){
    const {location,setLocation} = useContext(weatherContext).locationState
    const locationRef = useRef(location);locationRef.current=location
    const {locations,setLocations} = useContext(weatherContext).locationsState
    const {countryLocation,setCountryLocation} = useContext(weatherContext).countryLocationState
    const style = {
        display:'flex',
        flexDirection:'row',
        gap:'17px'
    }

    useEffect(()=>{
        console.log('location effect')
        if(locationRef.current.length > 1){
            let timeout = setTimeout(async ()=>{
                let results = await getGeoApi(locationRef.current)
                const contLocs = results.map((result)=>(
                    `${result.latitude} ${result.longitude}`
                ))
                setCountryLocation(contLocs)
                const locs = results.map((result)=>(
                    `${result.name}, ${result.country}`
                ))
                setLocations(locs)
                console.log(locs)
            },200)

            return ()=> clearTimeout(timeout)
        }   
    },[location])


    return(
        <div style={style}>
            <div className={styles.inputContainer}>
                <img src="src/assets/assets/images/icon-search.svg" alt="Search" srcset="" />
                <input type="text" placeholder="Search for a place..." value={location} onChange={(e)=>setLocation(e.target.value)}/>
             </div>
            <button className={styles.btn}>Search</button>
            <LocationsField />
        </div>
        
    )
}

function Location({cityName,locationClicked,setLocationClicked,index}){
    const {latitude,setLatitude} = useContext(weatherContext).latitudeState
    const {longitude,setLongitude} = useContext(weatherContext).longitudeState
    const {countryLocation} = useContext(weatherContext).countryLocationState
    const {country,setCountry} = useContext(weatherContext).countryState
    const {weatherStats,setWeatherStats} = useContext(weatherContext).weatherStatState
    async function clickLocation(e){
        const currentElement = e.target
        currentElement.className = styles.city
        setCountry(cityName)
        locationClicked!==null ? locationClicked.className = styles.cityVanish:null
        const [lat,long] = countryLocation[index].split(' ')
        console.log(lat,long)
        setLatitude(lat)
        setLongitude(long)
        setLocationClicked(currentElement)
        const data = await getWeatherApi(lat,long)
        console.log(data)
        setWeatherStats(data)
    }
    return(
        <div className={styles.cityVanish} onClick={clickLocation}>
            <p>{cityName}</p>
        </div>
    )
}

function LocationsField(){
    const {location,setLocation} = useContext(weatherContext).locationState
    const {locations,setLocations} = useContext(weatherContext).locationsState
    const [locationClicked,setLocationClicked] = useState(null)
    console.log(locations)
    let cities = locations.map((location,index)=>(
        <Location cityName={location} key={index} locationClicked={locationClicked} setLocationClicked={setLocationClicked} index={index}/>
        // <div className={styles.city} key={index}>
        //     <p>{location}</p>
        // </div> 
    )

    )
    console.log(cities)
    return(
        <div className={location.length <= 1 ? styles.locationsVanish:styles.locations}>
            {cities}
        </div>
    )
}

function CountryWeather(){
    const {country,setCountry} = useContext(weatherContext).countryState
    const {weatherStats,setWeatherStats} = useContext(weatherContext).weatherStatState
    const weatherDate = weatherStats !== null ? weatherStats.current_weather.time:null
    let date = weatherStats !== null ? new Date(weatherDate):null
    let day = weatherStats === null ? 'Tuesday, Aug 5, 2025':date.toLocaleDateString('en-US',{weekday:'long',month:'short',day:'numeric',year:'numeric'})
    
    // const {temperatureValue,setTemperatureValue} = useContext(weatherContext).temperatureValueState
    return(
        <div className={styles.countryContainer}>
            <div>
                <h2>{country}</h2>
                <p>{day}</p>
            </div>  
            <h1>
                {weatherStats !== null ? `${weatherStats.current_weather.temperature}°`:'20°'}
            </h1>
        </div>
    )
}

function TempStats({title,stat}){
    return(
        <div className={styles.stats}>
            <p>{title}</p>
            <h3>{stat}</h3>
        </div>
    )
}

function ForeCast({day,img,degs}){
    return(
        <div className={styles.foreCast}>
            <p style={{
                alignSelf:'center'
            }}>{day}</p>
            <img src={img} alt="image" srcset="" />
            <div>
                <p>{degs[0]}</p>
                <p>{degs[1]}</p>
            </div>
        </div>
        
    )
}

function HourlyForeCast({hour,img,deg}){
    return(
        <div className={styles.timeCont}>
            <div>
                <img src={img} alt="" srcset="" />
                <p>{hour}</p>
            </div> 
            <p>{deg}</p>
        </div>
    )

}

function Days({day,daysClicked,setDaysClicked}){
    return(
        <div className={styles.days} onClick={(e)=>{
            let currentElement  = e.target
            let previousElement = currentElement.previousElementSibling
            console.log(daysClicked)
            currentElement.className =  styles.daysClicked
            daysClicked === null ? null:daysClicked.className = styles.days
            setDaysClicked(currentElement)
            console.log('set')
        }}>
            {day}
        </div>
    )
}

function HourlyContainer(){
    const [dropdownClicked,setDropdownClicked] = useState(false)
    const [daysClicked,setDaysClicked] = useState(null)
    const {weatherStats,setWeatherStats} = useContext(weatherContext).weatherStatState
    let hours = weatherStats !== null ? weatherStats.hourly.time:null;
    let currentDate = weatherStats !== null ? new Date(weatherStats.current_weather.time).toLocaleDateString('en-US',{weekday:'long'}):null 
    let groupedDays = null;let currentTemp = [];let groupedIcons = null;let currentIcons = []
    if(hours !== null){
        groupedDays = hours.reduce((acc,hour,index)=>{
        let date = new Date(hour).toLocaleDateString('en-US',{weekday:'long'});
        if(!acc[date]){
            acc[date] = []
        }
        acc[date].push(weatherStats.hourly.temperature_2m[index])
        return acc
    },{});
        groupedIcons = hours.reduce((acc,hour,index)=>{
            let date = new Date(hour).toLocaleDateString('en-US',{weekday:'long'});         
            if(!acc[date]){ 
                acc[date] = []
            }
            acc[date].push(weatherStats.hourly.weathercode[index])
            return acc
        },{});
        // console.log(groupedDays)
        // console.log(groupedIcons)
        currentTemp = daysClicked !== null ? groupedDays[daysClicked.textContent].filter((time,index)=>index>=15 && index<=22):groupedDays[currentDate].filter((time,index)=>index>=15 && index<=22)
        currentIcons = daysClicked !== null ? groupedIcons[daysClicked.textContent].filter((time,index)=>index>=15 && index<=22):groupedIcons[currentDate].filter((time,index)=>index>=15 && index<=22)
        console.log(currentTemp)
        console.log(currentIcons)
    }
    return(
        <div onClick={(e)=>{e.stopPropagation();setDropdownClicked(false)}}>
            <div className={styles.hourlyMainContainer}>
                <div className={styles.hourlyCont}>
                    <p>Hourly forecast</p>
                    <div>
                        <div className={styles.dropdown} onClick={(e)=>{e.stopPropagation();setDropdownClicked(!dropdownClicked)}}>
                            <p>{daysClicked !== null ? daysClicked.textContent:currentDate === null ? 'Tuesday' : currentDate}</p>
                            <img src="src\assets\assets\images\icon-dropdown.svg" alt="tick" srcset="" className={null}/>
                        </div>
                    </div>
                    
                    {/* <select name="" id="" value={'Tuesday'}>
                        <option value="Monday">Monday</option>
                        <option value="Tuesday">Tuesday</option>
                        <option value="Wednesday">Wednesday</option>
                        <option value="Thursday">Thursday</option>
                        <option value="Friday">Friday</option>
                        <option value="Saturday">Saturday</option>
                    </select> */}

                </div>
                <HourlyForeCast hour={'3 PM'} img={currentIcons.length > 0 ? getWeatherIcon(currentIcons[0]) : weather.cloud} deg={`${currentTemp && currentTemp[0] ? currentTemp[0] : '20'}°`}/>
                <HourlyForeCast hour={'4 PM'} img={currentIcons.length > 1 ? getWeatherIcon(currentIcons[1]) : weather.cloudy} deg={`${currentTemp && currentTemp[1] ? currentTemp[1] : '20'}°`}/>
                <HourlyForeCast hour={'5 PM'} img={currentIcons.length > 2 ? getWeatherIcon(currentIcons[2]) : weather.sunny} deg={`${currentTemp && currentTemp[2] ? currentTemp[2] : '20'}°`}/>
                <HourlyForeCast hour={'6 PM'} img={currentIcons.length > 3 ? getWeatherIcon(currentIcons[3]) : weather.cloud} deg={`${currentTemp && currentTemp[3] ? currentTemp[3] : '19'}°`}/>
                <HourlyForeCast hour={'7 PM'} img={currentIcons.length > 4 ? getWeatherIcon(currentIcons[4]) : weather.snowy} deg={`${currentTemp && currentTemp[4] ? currentTemp[4] : '18'}°`}/>
                <HourlyForeCast hour={'8 PM'} img={currentIcons.length > 5 ? getWeatherIcon(currentIcons[5]) : weather.fog} deg={`${currentTemp && currentTemp[5] ? currentTemp[5] : '18'}°`}/>
                <HourlyForeCast hour={'9 PM'} img={currentIcons.length > 6 ? getWeatherIcon(currentIcons[6]) : weather.snowy} deg={`${currentTemp && currentTemp[6] ? currentTemp[6] : '17'}°`}/>
                <HourlyForeCast hour={'10 PM'} img={currentIcons.length > 7 ? getWeatherIcon(currentIcons[7]) : weather.cloud} deg={`${currentTemp && currentTemp[7] ? currentTemp[7] : '20'}°`}/>
            </div>
                <div className={!dropdownClicked ? styles.dropdownContent:styles.dropdownContentVisible}>
                    <Days day={'Monday'} daysClicked={daysClicked} setDaysClicked={setDaysClicked}/>
                    <Days day={'Tuesday'} daysClicked={daysClicked} setDaysClicked={setDaysClicked}/>
                    <Days day={'Wednesday'} daysClicked={daysClicked} setDaysClicked={setDaysClicked}/>
                    <Days day={'Thursday'} daysClicked={daysClicked} setDaysClicked={setDaysClicked}/>
                    <Days day={'Friday'} daysClicked={daysClicked} setDaysClicked={setDaysClicked}/>
                    <Days day={'Saturday'} daysClicked={daysClicked} setDaysClicked={setDaysClicked}/>
                    <Days day={'Sunday'} daysClicked={daysClicked} setDaysClicked={setDaysClicked}/>
                </div>
        </div>
    )
}

export default function SubHeader(){
    // const {windSpeedValue,setWindSpeedValue} = useContext(weatherContext).windSpeedValueState
    // const {precipitationValue,setPrecipitationValue} = useContext(weatherContext).precipitationValueState
    const {weatherStats,setWeatherStats} = useContext(weatherContext).weatherStatState
    const {location,setLocation} = useContext(weatherContext).locationState
    let currentWeather = weatherStats !== null ? weatherStats.current_weather:null
    let dailyHumidity = weatherStats !== null ? weatherStats.hourly.relativehumidity_2m.reduce((a,b)=>a+b,0)/weatherStats.hourly.relativehumidity_2m.length:null
    let dailyTime = weatherStats !== null ? weatherStats.daily.time.map((t)=>
        new Date(t).toLocaleDateString('en-US',{weekday:'short'})
    ):null

    let dailyTempMax = weatherStats !== null ? weatherStats.daily.temperature_2m_max:null
    let dailyTempMin = weatherStats !== null ? weatherStats.daily.temperature_2m_min : null 
    let dailyWeatherCode = weatherStats !== null ? weatherStats.daily.weathercode:null
    let style = {
        display: 'flex',
        position: 'relative',
        top:'50px',
        zIndex: 100,
        gap: '22px'
    }


    return(
        <div className={styles.mainContainer} onClick={()=>(location.length > 1 ? setLocation(''):null)}>
            <div className={styles.headerContainer}>
                <h2> How's the sky looking today? </h2>
                <InputField />
            </div>
            <CountryWeather />
            <div style={style}>
                <TempStats title={'Feels Like'} stat={currentWeather !== null ? `${currentWeather.temperature}°`:'20°'}/>
                <TempStats title={'Humidity'} stat={dailyHumidity !== null ? `${Math.round(dailyHumidity)}%`:'46%'} />
                <TempStats title={'Wind'} stat={currentWeather !== null ? `${currentWeather.windspeed}km/hr`:'46km/hr'}/>
                <TempStats title={'Precipitation'} stat={currentWeather !== null ? `${weatherStats.daily.precipitation_sum[0]}mm`:'16mm'}/>
            </div>
            <p>Daily forecast</p>
            <div style={{
                display:'flex',
                gap:'22px',
                position:'relative',
                top:'84px'
            }}>
                <ForeCast day={currentWeather !== null ? dailyTime[0]:'Mon'} img={currentWeather !== null ? getWeatherIcon(dailyWeatherCode[0]):weather.sunny} degs={currentWeather !== null ? [`${dailyTempMax[0]}°`,`${dailyTempMin[0]}°`]:['20°','14°']}/>
                <ForeCast day={currentWeather !== null ? dailyTime[1]:'Tue'} img={currentWeather !== null ? getWeatherIcon(dailyWeatherCode[1]):weather.rainy} degs={currentWeather !== null ? [`${dailyTempMax[1]}°`,`${dailyTempMin[1]}°`]:['21°','15°']}/>
                <ForeCast day={currentWeather !== null ? dailyTime[2]:'Wed'} img={currentWeather !== null ? getWeatherIcon(dailyWeatherCode[2]):weather.sunny} degs={currentWeather !== null ? [`${dailyTempMax[2]}°`,`${dailyTempMin[2]}°`]:['24°','14°']}/>
                <ForeCast day={currentWeather !== null ? dailyTime[3]:'Thu'} img={currentWeather !== null ? getWeatherIcon(dailyWeatherCode[3]):weather.cloudy} degs={currentWeather !== null ? [`${dailyTempMax[3]}°`,`${dailyTempMin[3]}°`]:['25°','13°']}/>
                <ForeCast day={currentWeather !== null ? dailyTime[4]:'Fri'} img={currentWeather !== null ? getWeatherIcon(dailyWeatherCode[4]):weather.stormy} degs={currentWeather !== null ? [`${dailyTempMax[4]}°`,`${dailyTempMin[4]}°`]:['21°','15°']}/>
                <ForeCast day={currentWeather !== null ? dailyTime[5]:'Sat'} img={currentWeather !== null ? getWeatherIcon(dailyWeatherCode[5]):weather.snowy} degs={currentWeather !== null ? [`${dailyTempMax[5]}°`,`${dailyTempMin[5]}°`]:['25°','16°']}/>
                <ForeCast day={currentWeather !== null ? dailyTime[6]:'Sun'} img={currentWeather !== null ? getWeatherIcon(dailyWeatherCode[6]):weather.fog} degs={currentWeather !== null ? [`${dailyTempMax[6]}°`,`${dailyTempMin[6]}°`]:['24°','15°']}/>
            </div>
            <HourlyContainer />
        </div>
        
        

    )
}