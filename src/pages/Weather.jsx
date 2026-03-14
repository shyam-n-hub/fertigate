import { useState, useEffect } from 'react';
import {
  MdThermostat, MdWaterDrop, MdAir, MdCompress,
  MdWbSunny, MdNightsStay, MdWarning, MdMyLocation,
  MdCloud, MdGrain
} from 'react-icons/md';
import { WiHumidity, WiBarometer, WiWindDeg, WiSunrise, WiSunset, WiUmbrella, WiDaySunny } from 'react-icons/wi';

const WEATHER_API_KEY = '4d8fb5b93d4af21d66a2948710284366';

const weatherIcons = {
  Clear: '☀️',
  Clouds: '☁️',
  Rain: '🌧️',
  Drizzle: '🌦️',
  Thunderstorm: '⛈️',
  Snow: '❄️',
  Mist: '🌫️',
  Fog: '🌫️',
  Haze: '🌫️',
};

export default function Weather() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [location, setLocation] = useState({ lat: null, lon: null, city: '' });

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({ lat: pos.coords.latitude, lon: pos.coords.longitude, city: '' });
        },
        () => {
          // Default to Bangalore if geolocation fails
          setLocation({ lat: 12.9716, lon: 77.5946, city: 'Bangalore' });
        }
      );
    } else {
      setLocation({ lat: 12.9716, lon: 77.5946, city: 'Bangalore' });
    }
  }, []);

  useEffect(() => {
    if (!location.lat) return;

    const fetchWeather = async () => {
      try {
        setLoading(true);
        const [currentRes, forecastRes] = await Promise.all([
          fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${location.lat}&lon=${location.lon}&units=metric&appid=${WEATHER_API_KEY}`),
          fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${location.lat}&lon=${location.lon}&units=metric&appid=${WEATHER_API_KEY}`)
        ]);

        if (!currentRes.ok || !forecastRes.ok) throw new Error('Failed to fetch weather data');

        const currentData = await currentRes.json();
        const forecastData = await forecastRes.json();

        setWeather(currentData);
        setLocation(prev => ({ ...prev, city: currentData.name }));

        // Get one entry per day for 7-day-ish forecast (API gives 5 days / 3hr intervals)
        const dailyMap = {};
        forecastData.list.forEach(item => {
          const date = item.dt_txt.split(' ')[0];
          if (!dailyMap[date]) dailyMap[date] = item;
        });
        setForecast(Object.values(dailyMap).slice(0, 7));
        setError('');
      } catch (err) {
        setError('Unable to load weather data. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
    const interval = setInterval(fetchWeather, 600000); // Refresh every 10 min
    return () => clearInterval(interval);
  }, [location.lat, location.lon]);

  const getAlerts = () => {
    if (!weather) return [];
    const alerts = [];
    if (weather.main.temp > 38) alerts.push({ type: 'alert-danger', icon: <MdThermostat />, msg: `High temperature alert: ${weather.main.temp}°C — Protect your crops from heat stress!` });
    if (weather.main.temp > 32)  alerts.push({ type: 'alert-warning', icon: <MdThermostat />, msg: `Warm temperature: ${weather.main.temp}°C — Consider additional irrigation.` });
    if (weather.weather[0]?.main === 'Rain' || weather.weather[0]?.main === 'Thunderstorm') alerts.push({ type: 'alert-info', icon: <MdGrain />, msg: 'Rain detected — You may reduce irrigation today.' });
    if (weather.wind.speed > 10) alerts.push({ type: 'alert-warning', icon: <MdAir />, msg: `Strong wind: ${weather.wind.speed} m/s — Secure loose equipment and covers.` });
    return alerts;
  };

  if (loading) {
    return <div className="loading-container"><div className="loading-spinner" /></div>;
  }

  if (error) {
    return (
      <div className="page-container">
        <div className="page-header"><h1>Weather</h1></div>
        <div className="empty-state"><MdCloud /><h3>{error}</h3></div>
      </div>
    );
  }

  const sunrise = weather?.sys?.sunrise ? new Date(weather.sys.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—';
  const sunset = weather?.sys?.sunset ? new Date(weather.sys.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '—';
  const mainWeather = weather?.weather?.[0]?.main || 'Clear';
  const alerts = getAlerts();

  return (
    <>
      <div className="page-header">
        <h1>Weather Monitoring</h1>
        <p>Real-time weather data for your farm</p>
      </div>

      {/* Current Weather */}
      <div className="weather-current">
        <div className="weather-current-main">
          <div className="weather-icon-large">{weatherIcons[mainWeather] || '🌤️'}</div>
          <div>
            <div className="weather-temp">{Math.round(weather.main.temp)}°C</div>
            <div className="weather-desc">{weather.weather[0]?.description}</div>
            <div className="weather-location"><MdMyLocation /> {location.city || 'Your Location'}</div>
          </div>
        </div>
        <div>
          <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>Feels like {Math.round(weather.main.feels_like)}°C</div>
          <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>Min {Math.round(weather.main.temp_min)}° / Max {Math.round(weather.main.temp_max)}°</div>
        </div>
      </div>

      {/* Weather Details */}
      <div className="weather-details-grid">
        <div className="weather-detail-card">
          <div className="detail-icon"><WiHumidity size={28} /></div>
          <div className="detail-value">{weather.main.humidity}%</div>
          <div className="detail-label">Humidity</div>
        </div>
        <div className="weather-detail-card">
          <div className="detail-icon"><MdAir /></div>
          <div className="detail-value">{weather.wind.speed} m/s</div>
          <div className="detail-label">Wind Speed</div>
        </div>
        <div className="weather-detail-card">
          <div className="detail-icon"><WiWindDeg size={28} /></div>
          <div className="detail-value">{weather.wind.deg}°</div>
          <div className="detail-label">Wind Direction</div>
        </div>
        <div className="weather-detail-card">
          <div className="detail-icon"><WiBarometer size={28} /></div>
          <div className="detail-value">{weather.main.pressure}</div>
          <div className="detail-label">Pressure (hPa)</div>
        </div>
        <div className="weather-detail-card">
          <div className="detail-icon"><WiSunrise size={28} /></div>
          <div className="detail-value">{sunrise}</div>
          <div className="detail-label">Sunrise</div>
        </div>
        <div className="weather-detail-card">
          <div className="detail-icon"><WiSunset size={28} /></div>
          <div className="detail-value">{sunset}</div>
          <div className="detail-label">Sunset</div>
        </div>
        <div className="weather-detail-card">
          <div className="detail-icon"><MdCloud /></div>
          <div className="detail-value">{weather.clouds?.all || 0}%</div>
          <div className="detail-label">Cloud Cover</div>
        </div>
        <div className="weather-detail-card">
          <div className="detail-icon"><MdWaterDrop /></div>
          <div className="detail-value">{weather.rain?.['1h'] || 0} mm</div>
          <div className="detail-label">Rain (1h)</div>
        </div>
      </div>

      {/* 7-Day Forecast */}
      <div className="forecast-section">
        <h3>Forecast</h3>
        <div className="forecast-grid">
          {forecast.map((day, idx) => {
            const date = new Date(day.dt * 1000);
            const dayName = idx === 0 ? 'Today' : date.toLocaleDateString('en', { weekday: 'short' });
            const icon = weatherIcons[day.weather[0]?.main] || '🌤️';
            return (
              <div key={idx} className="forecast-card">
                <div className="forecast-day">{dayName}</div>
                <div className="forecast-icon">{icon}</div>
                <div className="forecast-temp">{Math.round(day.main.temp_max)}°</div>
                <div className="forecast-temp-min">{Math.round(day.main.temp_min)}°</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Weather Alerts */}
      {alerts.length > 0 && (
        <div className="weather-alerts">
          <h3 style={{ marginBottom: '1rem' }}>⚠️ Weather Alerts</h3>
          {alerts.map((alert, idx) => (
            <div key={idx} className={`weather-alert ${alert.type}`}>
              {alert.icon}
              <span>{alert.msg}</span>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
