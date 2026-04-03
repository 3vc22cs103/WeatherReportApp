import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { getAQIInfo } from '../utils/helpers';
import './AirQuality.css';

const AQI_LABELS = ['Good', 'Moderate', 'Unhealthy (Sensitive)', 'Unhealthy', 'Very Unhealthy', 'Hazardous'];
const AQI_COLORS = ['#4caf50', '#cddc39', '#ff9800', '#f44336', '#9c27b0', '#7b1fa2'];

export default function AirQuality() {
  const { weather } = useWeather();
  if (!weather) return null;

  const aq = weather.current.air_quality;
  if (!aq) return (
    <div className="aq-card panel-card">
      <h3 className="panel-title">🌿 Air Quality</h3>
      <p className="aq-unavailable">Air quality data unavailable</p>
    </div>
  );

  // WeatherAPI uses EPA index 1-6
  const epaIdx = (aq['us-epa-index'] || 1) - 1;
  const label = AQI_LABELS[epaIdx] || 'Good';
  const color = AQI_COLORS[epaIdx] || AQI_COLORS[0];
  const pct = ((epaIdx + 1) / 6) * 100;

  const pollutants = [
    { name: 'PM2.5', value: aq.pm2_5?.toFixed(1), unit: 'μg/m³' },
    { name: 'PM10', value: aq.pm10?.toFixed(1), unit: 'μg/m³' },
    { name: 'O₃', value: aq.o3?.toFixed(1), unit: 'μg/m³' },
    { name: 'NO₂', value: aq.no2?.toFixed(1), unit: 'μg/m³' },
    { name: 'SO₂', value: aq.so2?.toFixed(1), unit: 'μg/m³' },
    { name: 'CO', value: aq.co?.toFixed(0), unit: 'μg/m³' },
  ].filter(p => p.value !== undefined && p.value !== 'undefined');

  return (
    <div className="aq-card panel-card">
      <h3 className="panel-title">🌿 Air Quality</h3>

      <div className="aq-score-row">
        <div className="aq-circle" style={{ '--aq-color': color }}>
          <span className="aq-index">{epaIdx + 1}</span>
          <span className="aq-scale">/6</span>
        </div>
        <div>
          <p className="aq-label" style={{ color }}>{label}</p>
          <p className="aq-desc">EPA Air Quality Index</p>
        </div>
      </div>

      {/* Scale bar */}
      <div className="aq-bar-wrapper" aria-label={`Air quality: ${label}`}>
        <div className="aq-bar-track">
          <div
            className="aq-bar-fill"
            style={{ width: `${pct}%`, background: `linear-gradient(90deg, #4caf50, ${color})` }}
          />
          <div className="aq-bar-thumb" style={{ left: `${pct}%`, background: color }} />
        </div>
        <div className="aq-bar-labels">
          {AQI_LABELS.slice(0, 4).map((l, i) => (
            <span key={i} style={{ color: AQI_COLORS[i], fontSize: 10 }}>{['Good', 'Mod.', 'USG', 'Unhealthy'][i]}</span>
          ))}
        </div>
      </div>

      {/* Pollutant grid */}
      {pollutants.length > 0 && (
        <div className="pollutant-grid">
          {pollutants.map(p => (
            <div key={p.name} className="pollutant-item">
              <span className="pollutant-name">{p.name}</span>
              <span className="pollutant-value">{p.value}</span>
              <span className="pollutant-unit">{p.unit}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
