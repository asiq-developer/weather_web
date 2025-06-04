// App.js
import './App.css';
import { useState } from 'react';
import search_icon from './assets/search (1).png';
import sun_icon from './assets/sun.png';
import rain_Icon from './assets/rainy-day.png';
import cloud_Icon from './assets/cloudy.png';
import snow_Icon from './assets/snow.png';
import drizzle_Icon from './assets/humidit.png';
import weather from './assets/weather-news.png';
import moon from './assets/moon.png';
import rainn from './assets/rainy.png';
import humidityn from './assets/night.png';
import WeatherDetails from './WeatherDetails';

function App() {
  const [icon, setIcon] = useState(weather);
  const [temp, setTemp] = useState(0);
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('IN');
  const [lat, setLat] = useState(0);
  const [lon, setLon] = useState(0);
  const [humidity, setHumidity] = useState(0);
  const [wind, setWind] = useState(0);
  const [text, setText] = useState('');
  const [cityNotFound, setCityNotFound] = useState(false);
  const [loading, setLoading] = useState(false);

  const weatherIconMap = {
    "01d": sun_icon,
    "01n": moon,
    "02d": cloud_Icon,
    "02n": cloud_Icon,
    "03d": drizzle_Icon,
    "03n": drizzle_Icon,
    "04d": drizzle_Icon,
    "04n": humidityn,
    "09d": rain_Icon,
    "09n": rainn,
    "10d": rain_Icon,
    "10n": rainn,
    "13d": snow_Icon,
    "13n": snow_Icon,
  };

  const search = async () => {
    setLoading(true);
    setCityNotFound(false);
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${text}&appid=aea0a68727a97280cced847da9dee669&units=metric`;

    try {
      const res = await fetch(url);
      const data = await res.json();

      if (data.cod === "404") {
        setCityNotFound(true);
        setLoading(false);
        return;
      }

      setHumidity(data.main.humidity);
      setWind(data.wind.speed);
      setTemp(Math.floor(data.main.temp));
      setCity(data.name);
      setCountry(data.sys.country);
      setLat(data.coord.lat);
      setLon(data.coord.lon);

      const weatherIconCode = data.weather[0].icon;
      const iconImg = weatherIconMap[weatherIconCode];
      setIcon(iconImg || sun_icon);

    } catch (error) {
      console.error("Error fetching weather:", error);
      setCityNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  const handleCity = (e) => setText(e.target.value);
  const handleKeyDown = (e) => {
    if (e.key === "Enter") search();
  };

  return (
    <div className="container">
      <div className='input_container'>
        <input
          onChange={handleCity}
          type='text'
          className='cityInput'
          value={text}
          placeholder='Search city'
          onKeyDown={handleKeyDown}
        />
        <img
          onClick={search}
          className='search_icon_img'
          src={search_icon}
          alt='Search icon'
        />
      </div>

      {loading && <div className="loading">Loading...</div>}
      {cityNotFound && <div className="error">City not found</div>}

      {!cityNotFound && !loading && (
        <WeatherDetails
          icon={icon}
          temp={temp}
          city={city}
          country={country}
          humidity={humidity}
          wind={wind}
          lat={lat}
          lon={lon}
        />
      )}
    </div>
  );
}

export default App;
