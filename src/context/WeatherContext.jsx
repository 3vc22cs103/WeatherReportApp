import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { fetchForecast, fetchSearch } from '../services/weatherApi';

const WeatherContext = createContext(null);

const SAVED_LOCATIONS_KEY = 'weather_saved_locations';
const MAX_SAVED = 5;

export function WeatherProvider({ children }) {
  const [query, setQuery] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unit, setUnit] = useState('C');
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('weather_theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  const [savedLocations, setSavedLocations] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SAVED_LOCATIONS_KEY)) || [];
    } catch {
      return [];
    }
  });
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('Temperature');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('weather_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(SAVED_LOCATIONS_KEY, JSON.stringify(savedLocations));
  }, [savedLocations]);

  const loadWeather = useCallback(async (locationQuery) => {
    setLoading(true);
    setError(null);
    setSelectedDayIdx(0);
    try {
      const data = await fetchForecast(locationQuery, 7);
      setWeather(data);
      setQuery(data.location.name);
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Auto-detect on first load
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => loadWeather(`${pos.coords.latitude},${pos.coords.longitude}`),
        () => loadWeather('London')
      );
    } else {
      loadWeather('London');
    }
  }, [loadWeather]);

  const searchCities = useCallback(async (q) => {
    if (!q || q.length < 2) { setSearchResults([]); return; }
    setSearchLoading(true);
    try {
      const results = await fetchSearch(q);
      setSearchResults(results);
    } catch {
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  }, []);

  const saveLocation = useCallback((loc) => {
    setSavedLocations(prev => {
      const exists = prev.find(l => l.name === loc.name);
      if (exists) return prev.filter(l => l.name !== loc.name);
      if (prev.length >= MAX_SAVED) return [...prev.slice(1), loc];
      return [...prev, loc];
    });
  }, []);

  const isLocationSaved = useCallback((name) => {
    return savedLocations.some(l => l.name === name);
  }, [savedLocations]);

  const convert = useCallback((celsius) => {
    if (unit === 'F') return Math.round(celsius * 9 / 5 + 32);
    return Math.round(celsius);
  }, [unit]);

  const tempUnit = unit === 'C' ? '°C' : '°F';

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');
  const toggleUnit = () => setUnit(u => u === 'C' ? 'F' : 'C');

  return (
    <WeatherContext.Provider value={{
      weather, loading, error, query, unit, theme, savedLocations,
      searchResults, searchLoading, selectedDayIdx, activeTab,
      setActiveTab, setSelectedDayIdx,
      loadWeather, searchCities, saveLocation, isLocationSaved,
      convert, tempUnit, toggleTheme, toggleUnit,
      setSearchResults,
    }}>
      {children}
    </WeatherContext.Provider>
  );
}

export function useWeather() {
  const ctx = useContext(WeatherContext);
  if (!ctx) throw new Error('useWeather must be used within WeatherProvider');
  return ctx;
}
