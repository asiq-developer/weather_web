// WeatherDetails.js
import humidity_icon from './assets/humidity.png';
import wind_icon from './assets/wind.png';

const WeatherDetails = ({ icon, temp, city, country, lat, lon, wind, humidity }) => {
  return (
    <>
      <div className='image'>
        <img className='weather_img' src={icon} alt='weather icon' />
      </div>
      <div className='temp'>{temp}℃</div>
      <div className='location'>{city}</div>
      <div className='country'>{country}</div>
      <div className='cord'>
        <div>
          <span className='lat'>Latitude:</span>
          <span>{lat}</span>
        </div> 
        <div>
          <span className='lat'>Longitude:</span>
          <span>{lon}</span>
        </div>
      </div>
      <div className='data-container'>
        <div className='element'>
          <img src={humidity_icon} alt='humidity icon' className='icon' />
          <div className='data'>
            <div className='humidity-percent'>{humidity}%</div>
            <div className='text'>Humidity</div>
          </div>
        </div>
        <div className='element'>
          <img src={wind_icon} alt='wind icon' className='icon' />
          <div className='data'>
            <div className='wind_percent'>{wind} m/s</div>
            <div className='text'>Wind Speed</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WeatherDetails;
