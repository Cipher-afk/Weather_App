import sunnySrc from '../assets/assets/images/icon-sunny.webp'
import rainySrc from '../assets/assets/images/icon-rain.webp'
import foggySrc from '../assets/assets/images/icon-fog.webp'
import snowySrc from '../assets/assets/images/icon-snow.webp'
import drizzySrc from '../assets/assets/images/icon-drizzle.webp'
import cloudySrc from '../assets/assets/images/icon-partly-cloudy.webp'
import stormySrc from '../assets/assets/images/icon-storm.webp'
import overcastSrc from '../assets/assets/images/icon-overcast.webp'

const weatherIcons = {
    0:sunnySrc,
    1:sunnySrc,
    2:cloudySrc,
    3:overcastSrc,
    45:foggySrc,
    48:foggySrc,
    51:drizzySrc,
    53:drizzySrc,
    55:drizzySrc,
    61:rainySrc,
    63:rainySrc,
    65:rainySrc,
    71:snowySrc,
    73:snowySrc,
    75:snowySrc,
    80:rainySrc,
    81:rainySrc,
    82:rainySrc,
    85:snowySrc,
    86:snowySrc,
    95:stormySrc,
    96:stormySrc,
    99:stormySrc
}

export function getWeatherIcon(code){
    return weatherIcons[code] ?? sunnySrc
}
