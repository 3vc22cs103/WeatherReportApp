import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { getUVInfo } from '../utils/helpers';
import './DetailPanels.css';

function UVCard() {
  const { weather } = useWeather();
  if (!weather) return null;
  const uv = weather.current.uv;
  const { label, color } = getUVInfo(uv);
  const pct = Math.min((uv / 12) * 100, 100);

  return (
    <div className="detail-card panel-card">
      <h3 className="panel-title">☀️ UV Index</h3>
      <div className="uv-display">
        <span className="uv-value" style={{ color }}>{uv}</span>
        <span className="uv-label" style={{ color }}>{label}</span>
      </div>
      <div className="uv-bar-track">
        <div className="uv-bar-fill" style={{ width: `${pct}%`, background: `linear-gradient(90deg, #4caf50, #ff9800, #f44336, #9c27b0)` }} />
      </div>
      <p className="uv-tip">
        {uv <= 2 ? 'No protection needed' :
         uv <= 5 ? 'Wear sunscreen SPF 30+' :
         uv <= 7 ? 'Seek shade midday · SPF 50+' :
         'Avoid sun 10am–4pm · Full protection'}
      </p>
    </div>
  );
}

function VisibilityPressureCard() {
  const { weather } = useWeather();
  if (!weather) return null;
  const { vis_km, pressure_mb, wind_dir, wind_degree } = weather.current;

  const visLabel = vis_km >= 10 ? 'Clear' : vis_km >= 5 ? 'Moderate' : vis_km >= 1 ? 'Poor' : 'Very Poor';
  const visPct = Math.min((vis_km / 30) * 100, 100);

  return (
    <div className="detail-card panel-card">
      <h3 className="panel-title">👁️ Visibility & Pressure</h3>
      <div className="vp-row">
        <div className="vp-item">
          <span className="vp-icon">👁️</span>
          <span className="vp-value">{vis_km} km</span>
          <span className="vp-label">{visLabel}</span>
          <div className="mini-bar-track">
            <div className="mini-bar-fill" style={{ width: `${visPct}%`, background: 'var(--accent)' }} />
          </div>
        </div>
        <div className="vp-divider" />
        <div className="vp-item">
          <span className="vp-icon">🌡️</span>
          <span className="vp-value">{pressure_mb} hPa</span>
          <span className="vp-label">Pressure</span>
          <span className="vp-sub">
            {pressure_mb > 1013 ? '↑ Rising' : pressure_mb < 1009 ? '↓ Falling' : '→ Stable'}
          </span>
        </div>
      </div>
      <div className="wind-dir-row">
        <div className="compass" aria-label={`Wind direction: ${wind_dir}`}>
          <div className="compass-arrow" style={{ transform: `rotate(${wind_degree}deg)` }}>↑</div>
        </div>
        <div>
          <p className="vp-value">{wind_dir}</p>
          <p className="vp-label">Wind Direction</p>
        </div>
      </div>
    </div>
  );
}

function HumidityCard() {
  const { weather, selectedDayIdx } = useWeather();
  if (!weather) return null;

  const { humidity, feelslike_c, temp_c } = weather.current;
  const dewPoint = (temp_c - ((100 - humidity) / 5)).toFixed(1);
  const pct = humidity;

  return (
    <div className="detail-card panel-card">
      <h3 className="panel-title">💧 Humidity</h3>
      <div className="humidity-display">
        <div className="humidity-circle" style={{ '--pct': pct }}>
          <svg viewBox="0 0 80 80" className="hum-svg">
            <circle cx="40" cy="40" r="34" fill="none" stroke="var(--grid-line)" strokeWidth="6" />
            <circle
              cx="40" cy="40" r="34"
              fill="none"
              stroke="#4fc3f7"
              strokeWidth="6"
              strokeDasharray={`${(pct / 100) * 213.6} 213.6`}
              strokeLinecap="round"
              transform="rotate(-90 40 40)"
            />
          </svg>
          <span className="hum-value">{humidity}%</span>
        </div>
        <div className="hum-stats">
          <div className="hum-stat">
            <span className="hum-stat-label">Dew Point</span>
            <span className="hum-stat-value">{dewPoint}°C</span>
          </div>
          <div className="hum-stat">
            <span className="hum-stat-label">Comfort</span>
            <span className="hum-stat-value">
              {humidity < 30 ? 'Dry' : humidity < 60 ? 'Comfortable' : humidity < 80 ? 'Humid' : 'Very Humid'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export { UVCard, VisibilityPressureCard, HumidityCard };
