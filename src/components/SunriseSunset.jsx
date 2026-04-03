import React from 'react';
import { useWeather } from '../context/WeatherContext';
import './SunriseSunset.css';

function timeToMinutes(timeStr) {
  // timeStr: "06:12 AM"
  if (!timeStr) return 0;
  const [time, period] = timeStr.split(' ');
  let [h, m] = time.split(':').map(Number);
  if (period === 'PM' && h !== 12) h += 12;
  if (period === 'AM' && h === 12) h = 0;
  return h * 60 + m;
}

export default function SunriseSunset() {
  const { weather, selectedDayIdx } = useWeather();
  if (!weather) return null;

  const astro = weather.forecast.forecastday[selectedDayIdx]?.astro;
  if (!astro) return null;

  const { sunrise, sunset } = astro;
  const nowMins = new Date().getHours() * 60 + new Date().getMinutes();
  const riseMins = timeToMinutes(sunrise);
  const setMins = timeToMinutes(sunset);
  const dayDuration = setMins - riseMins;

  const rawPct = Math.max(0, Math.min(1, (nowMins - riseMins) / dayDuration));
  const isDaytime = nowMins >= riseMins && nowMins <= setMins;

  // Arc math — 180° semicircle
  const cx = 140, cy = 110, r = 95;
  const startAngle = Math.PI; // left
  const endAngle = 0;         // right
  const angle = startAngle - rawPct * Math.PI;
  const sunX = cx + r * Math.cos(angle);
  const sunY = cy + r * Math.sin(angle);

  const arcPath = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;

  return (
    <div className="sun-card panel-card">
      <h3 className="panel-title">🌅 Sunrise & Sunset</h3>
      <div className="sun-arc-wrapper">
        <svg viewBox="0 0 280 120" className="sun-arc-svg" aria-label={`Sunrise ${sunrise}, Sunset ${sunset}`}>
          {/* Background arc */}
          <path d={arcPath} fill="none" stroke="var(--grid-line)" strokeWidth="4" strokeLinecap="round" />
          {/* Progress arc */}
          {isDaytime && (
            <path
              d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${sunX} ${sunY}`}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="4"
              strokeLinecap="round"
            />
          )}
          {/* Sun dot */}
          {isDaytime && (
            <circle cx={sunX} cy={sunY} r="8" fill="#fcc934" className="sun-dot">
              <animate attributeName="r" values="7;9;7" dur="3s" repeatCount="indefinite" />
            </circle>
          )}
          {/* Horizon line */}
          <line x1={cx - r - 10} y1={cy} x2={cx + r + 10} y2={cy} stroke="var(--grid-line)" strokeWidth="1" strokeDasharray="4 4" />
        </svg>
        <div className="sun-times">
          <div className="sun-time-item">
            <span className="sun-icon">🌄</span>
            <span className="sun-label">Sunrise</span>
            <span className="sun-value">{sunrise}</span>
          </div>
          <div className="sun-time-item">
            <span className="sun-icon">🌇</span>
            <span className="sun-label">Sunset</span>
            <span className="sun-value">{sunset}</span>
          </div>
        </div>
      </div>
      {astro.moon_phase && (
        <div className="moon-row">
          <span className="moon-icon" role="img" aria-label={astro.moon_phase}>🌙</span>
          <div>
            <p className="moon-phase-name">{astro.moon_phase}</p>
            <p className="moon-label">Moon Phase</p>
          </div>
          {astro.moonrise && astro.moonset && (
            <div className="moon-times">
              <span>{astro.moonrise}</span>
              <span className="moon-divider">→</span>
              <span>{astro.moonset}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
