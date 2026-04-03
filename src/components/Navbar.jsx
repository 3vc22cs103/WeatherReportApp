import React from 'react';
import { useWeather } from '../context/WeatherContext';
import SearchBar from './SearchBar';
import './Navbar.css';

export default function Navbar() {
  const { theme, toggleTheme, weather } = useWeather();

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="navbar-brand">
        <span className="brand-icon" aria-hidden="true">🌤️</span>
        <div className="brand-text">
          <span className="brand-name">WeatherNow</span>
          {weather && (
            <span className="brand-location">{weather.location.name}</span>
          )}
        </div>
      </div>

      <div className="navbar-center">
        <SearchBar />
      </div>

      <div className="navbar-right">
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  );
}
