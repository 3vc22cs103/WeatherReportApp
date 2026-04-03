import React, { useMemo } from 'react';
import { useWeather } from '../context/WeatherContext';
import { getWeatherIcon, getDayName } from '../utils/helpers';
import './ForecastStrip.css';

export default function ForecastStrip() {
  const { weather, convert, tempUnit, selectedDayIdx, setSelectedDayIdx } = useWeather();
  if (!weather) return null;

  const { forecast } = weather;

  return (
    <div className="forecast-strip-wrapper">
      <div className="forecast-strip" role="list" aria-label="7-day forecast">
        {forecast.forecastday.map((day, idx) => {
          const icon = getWeatherIcon(day.day.condition.code, 1);
          const name = getDayName(day.date, idx);
          const isActive = selectedDayIdx === idx;

          return (
            <button
              key={day.date}
              className={`forecast-day-card ${isActive ? 'active' : ''}`}
              onClick={() => setSelectedDayIdx(idx)}
              role="listitem"
              aria-label={`${name}: High ${convert(day.day.maxtemp_c)}${tempUnit}, Low ${convert(day.day.mintemp_c)}${tempUnit}`}
              aria-pressed={isActive}
              tabIndex={0}
            >
              <span className="fday-name">{name}</span>
              <span className="fday-icon" role="img" aria-label={day.day.condition.text}>
                {icon}
              </span>
              <div className="fday-temps">
                <span className="fday-high">{convert(day.day.maxtemp_c)}°</span>
                <span className="fday-low">{convert(day.day.mintemp_c)}°</span>
              </div>
              {day.day.daily_chance_of_rain > 20 && (
                <span className="fday-rain">💧 {day.day.daily_chance_of_rain}%</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
