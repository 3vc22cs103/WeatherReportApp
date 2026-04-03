import React from 'react';
import { useWeather } from '../context/WeatherContext';
import './SavedLocations.css';

export default function SavedLocations() {
  const { savedLocations, loadWeather, saveLocation, weather } = useWeather();
  if (!savedLocations.length) return null;

  return (
    <div className="saved-locations">
      <h3 className="saved-title">📌 Saved Locations</h3>
      <div className="saved-list">
        {savedLocations.map((loc) => {
          const isActive = weather?.location.name === loc.name;
          return (
            <button
              key={loc.name}
              className={`saved-chip ${isActive ? 'active' : ''}`}
              onClick={() => loadWeather(loc.query)}
              aria-label={`Load weather for ${loc.name}`}
              aria-pressed={isActive}
            >
              <span className="saved-chip-icon">📍</span>
              {loc.name}
              <span
                className="saved-remove"
                role="button"
                tabIndex={0}
                aria-label={`Remove ${loc.name}`}
                onClick={(e) => { e.stopPropagation(); saveLocation(loc); }}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.stopPropagation(); saveLocation(loc); } }}
              >×</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
