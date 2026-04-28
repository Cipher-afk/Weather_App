import { useState } from 'react'
import styles from './SubHeader.module.css'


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
    const style = {
        display:'flex',
        flexDirection:'row',
        gap:'17px'
    }
    return(
        <div style={style}>
            <div className={styles.inputContainer}>
                <img src="src/assets/assets/images/icon-search.svg" alt="Search" srcset="" />
                <input type="text" placeholder="Search for a place..." />
             </div>
            <button className={styles.btn}>Search</button>
        </div>
        
    )
}

function CountryWeather(){
    return(
        <div className={styles.countryContainer}>
            <div>
                <h2>Berlin, Germany</h2>
                <p>Tuesday, Aug 5, 2025</p>
            </div>  
            <h1>
                20°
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

function Days({day}){
    return(
        <div className={styles.days}>
            {day}
        </div>
    )
}

function HourlyContainer(){
    const [dropdownClicked,setDropdownClicked] = useState(false)
    return(
        <div>
            <div className={styles.hourlyMainContainer}>
                <div className={styles.hourlyCont}>
                    <p>Hourly forecast</p>
                    <div>
                        <div className={styles.dropdown} onClick={()=>setDropdownClicked(!dropdownClicked)}>
                            <p>Tuesday</p>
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
                <HourlyForeCast hour={'3 PM'} img={weather.cloud} deg={'20°'}/>
                <HourlyForeCast hour={'4 PM'} img={weather.cloudy} deg={'20°'}/>
                <HourlyForeCast hour={'5 PM'} img={weather.sunny} deg={'20°'}/>
                <HourlyForeCast hour={'6 PM'} img={weather.cloud} deg={'19°'}/>
                <HourlyForeCast hour={'7 PM'} img={weather.snowy} deg={'18°'}/>
                <HourlyForeCast hour={'8 PM'} img={weather.fog} deg={'18°'}/>
                <HourlyForeCast hour={'9 PM'} img={weather.snowy} deg={'17°'}/>
                <HourlyForeCast hour={'10 PM'} img={weather.cloud} deg={'20°'}/>
            </div>
                <div className={!dropdownClicked ? styles.dropdownContent:styles.dropdownContentVisible}>
                    <Days day={'Monday'}/>
                    <Days day={'Tuesday'}/>
                    <Days day={'Wednesday'}/>
                    <Days day={'Thursday'}/>
                    <Days day={'Friday'}/>
                    <Days day={'Saturday'}/>
                    <Days day={'Sunday'}/>
                </div>
        </div>
    )
}

export default function SubHeader(){
    let style = {
        display: 'flex',
        position: 'relative',
        top:'50px',
        zIndex: 100,
        gap: '22px'
    }


    return(
        <div className={styles.mainContainer}>
            <div className={styles.headerContainer}>
                <h2> How's the sky looking today? </h2>
                <InputField />
            </div>
            <CountryWeather />
            <div style={style}>
                <TempStats title={'Feels Like'} stat={'18°'}/>
                <TempStats title={'Humidity'} stat={'46%'}/>
                <TempStats title={'Wind'} stat={'14km/hr'}/>
                <TempStats title={'Precipitation'} stat={'0mm'}/>
            </div>
            <p>Daily forecast</p>
            <div style={{
                display:'flex',
                gap:'22px',
                position:'relative',
                top:'84px'
            }}>
                <ForeCast day={'Tue'} img={weather.drizzle} degs={['20°','14°']}/>
                <ForeCast day={'Wed'} img={weather.rainy} degs={['21°','15°']}/>
                <ForeCast day={'Thu'} img={weather.sunny} degs={['24°','14°']}/>
                <ForeCast day={'Fri'} img={weather.cloudy} degs={['25°','13°']}/>
                <ForeCast day={'Sat'} img={weather.stormy} degs={['21°','15°']}/>
                <ForeCast day={'Sun'} img={weather.snowy} degs={['25°','16°']}/>
                <ForeCast day={'Mon'} img={weather.fog} degs={['24°','15°']}/>
            </div>
            <HourlyContainer />
        </div>
        
        

    )
}