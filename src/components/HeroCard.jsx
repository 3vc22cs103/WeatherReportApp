import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { getWeatherIcon } from '../utils/helpers';
import './HeroCard.css';

export default function HeroCard() {
  const { weather, unit, convert, tempUnit, toggleUnit, loadWeather, saveLocation, isLocationSaved } = useWeather();
  if (!weather) return null;

  const { current, location, forecast } = weather;
  const today = forecast.forecastday[0].day;
  const saved = isLocationSaved(location.name);

  const useMyLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => loadWeather(`${pos.coords.latitude},${pos.coords.longitude}`),
        () => {}
      );
    }
  };

  const weatherIcon = getWeatherIcon(current.condition.code, current.is_day);

  return (
    <div className="hero-card">
      {/* Top Meta Row */}
      <div className="hero-meta">
        <div className="hero-location">
          <button
            className="geo-btn"
            onClick={useMyLocation}
            title="Use my location"
            aria-label="Use my location"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/>
            </svg>
          </button>
          <span className="city-name">{location.name}</span>
          <span className="region-name">{location.region && `${location.region}, `}{location.country}</span>
        </div>
        <div className="hero-actions">
          <button
            className={`save-btn ${saved ? 'saved' : ''}`}
            onClick={() => saveLocation({ name: location.name, query: `${location.lat},${location.lon}` })}
            aria-label={saved ? 'Remove from saved' : 'Save location'}
            title={saved ? 'Remove from favorites' : 'Add to favorites'}
          >
            {saved ? '★' : '☆'}
          </button>
          <div className="unit-toggle" role="group" aria-label="Temperature unit">
            <button
              className={`unit-btn ${unit === 'C' ? 'active' : ''}`}
              onClick={() => unit !== 'C' && toggleUnit()}
              aria-pressed={unit === 'C'}
            >°C</button>
            <span className="unit-divider">|</span>
            <button
              className={`unit-btn ${unit === 'F' ? 'active' : ''}`}
              onClick={() => unit !== 'F' && toggleUnit()}
              aria-pressed={unit === 'F'}
            >°F</button>
          </div>
        </div>
      </div>

      {/* Main Weather Display */}
      <div className="hero-body">
        <div className="hero-left">
          <div className="weather-icon-wrap">
            <span className="weather-emoji" role="img" aria-label={current.condition.text}>
              {weatherIcon}
            </span>
          </div>
          <div className="temp-block">
            <div className="temp-display">
              <span className="temp-value">{convert(current.temp_c)}</span>
              <span className="temp-unit">{tempUnit}</span>
            </div>
            <p className="condition-text">{current.condition.text}</p>
            <p className="feels-like">Feels like {convert(current.feelslike_c)}{tempUnit}</p>
          </div>
        </div>

        <div className="hero-right">
          <div className="datetime-block">
            <p className="day-name">{new Date().toLocaleDateString([], { weekday: 'long' })}</p>
            <p className="current-time">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
          </div>
          <div className="metrics-grid">
            <MetricItem icon="💧" label="Humidity" value={`${current.humidity}%`} />
            <MetricItem icon="🌬️" label="Wind" value={`${current.wind_kph} km/h`} />
            <MetricItem icon="🌧️" label="Precip" value={`${current.precip_mm} mm`} />
            <MetricItem icon="☀️" label="UV Index" value={current.uv} />
            <MetricItem icon="👁️" label="Visibility" value={`${current.vis_km} km`} />
            <MetricItem icon="🌡️" label="Pressure" value={`${current.pressure_mb} hPa`} />
          </div>
        </div>
      </div>

      {/* High / Low Strip */}
      <div className="highlow-strip">
        <span>H: <strong>{convert(today.maxtemp_c)}{tempUnit}</strong></span>
        <span className="dot">·</span>
        <span>L: <strong>{convert(today.mintemp_c)}{tempUnit}</strong></span>
        {today.daily_chance_of_rain > 0 && (
          <>
            <span className="dot">·</span>
            <span>🌧️ {today.daily_chance_of_rain}% chance of rain</span>
          </>
        )}
      </div>
    </div>
  );
}

function MetricItem({ icon, label, value }) {
  return (
    <div className="metric-item">
      <span className="metric-icon" aria-hidden="true">{icon}</span>
      <div>
        <span className="metric-value">{value}</span>
        <span className="metric-label">{label}</span>
      </div>
    </div>
  );
}
