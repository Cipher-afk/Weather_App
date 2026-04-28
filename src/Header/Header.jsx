import { useState,createContext,useContext } from "react"
import { weatherContext } from "../Contexts"
import styles from "./Header.module.css"

function Units({unit,values}){
    let unitValues = values.map((value,index)=>
    <div className={styles.measurements}>
        <p>{value}</p> 
        <img src='src\assets\assets\images\icon-checkmark.svg' alt="tick" srcset="" className={null}/>
    </div>
    )
    return(
        <div className={styles.unitContainer}>
            <p>{unit}</p>
            {unitValues}
        </div>
    )
}




export default function Header(){
    const [unitsClicked,setUnitsClicked] = useState(false)
    return(
        <div className={styles.header}>
            <img src="src\assets\assets\images\logo.svg" alt="logo" />
            
            <div>
                <div className={styles.units} onClick={()=>setUnitsClicked(!unitsClicked)}>
                    <img src="src\assets\assets\images\icon-units.svg" />
                    <p>Units</p>
                    <img src="src\assets\assets\images\icon-dropdown.svg"/>
                </div>
                <div className={!unitsClicked ? styles.imperialVanish: styles.imperial}>
                    <p>Switch to Imperial</p>
                    <Units unit={'Temperaturwe'} values={['Celsius (°C)','Fahrenheit (°F)']}/>
                    <hr />
                    <Units unit={'Wind Speed'} values={['km/h','mph']}/>
                    <hr />
                    <Units unit={'Precipitation'} values={['Millimeters(mm)','Inches (in)']}/>
                </div>
            </div>
        </div>
    )
}