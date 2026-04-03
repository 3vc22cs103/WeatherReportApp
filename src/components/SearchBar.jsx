import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useWeather } from '../context/WeatherContext';
import { debounce } from '../utils/helpers';
import './SearchBar.css';

export default function SearchBar() {
  const { query, searchCities, searchResults, searchLoading, loadWeather, setSearchResults } = useWeather();
  const [inputVal, setInputVal] = useState('');
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const debouncedSearch = useCallback(debounce(searchCities, 350), [searchCities]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleChange = (e) => {
    const val = e.target.value;
    setInputVal(val);
    if (val.length >= 2) {
      debouncedSearch(val);
      setOpen(true);
    } else {
      setSearchResults([]);
      setOpen(false);
    }
  };

  const handleSelect = (city) => {
    loadWeather(`${city.lat},${city.lon}`);
    setInputVal('');
    setOpen(false);
    setSearchResults([]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputVal.trim()) {
      loadWeather(inputVal.trim());
      setInputVal('');
      setOpen(false);
    }
  };

  return (
    <div className="search-bar-wrapper" ref={ref}>
      <form onSubmit={handleSubmit} className="search-form" role="search">
        <span className="search-icon" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
        </span>
        <input
          type="text"
          className="search-input"
          placeholder="Search for a city..."
          value={inputVal}
          onChange={handleChange}
          onFocus={() => searchResults.length > 0 && setOpen(true)}
          aria-label="Search for a city"
          aria-autocomplete="list"
          aria-expanded={open}
          autoComplete="off"
        />
        {searchLoading && <span className="search-spinner" aria-hidden="true" />}
      </form>

      {open && searchResults.length > 0 && (
        <ul className="search-dropdown" role="listbox" aria-label="City suggestions">
          {searchResults.slice(0, 6).map((city) => (
            <li
              key={`${city.lat}-${city.lon}`}
              className="search-dropdown-item"
              role="option"
              onClick={() => handleSelect(city)}
              onKeyDown={(e) => e.key === 'Enter' && handleSelect(city)}
              tabIndex={0}
            >
              <span className="search-city-icon" aria-hidden="true">📍</span>
              <div className="search-city-info">
                <span className="search-city-name">{city.name}</span>
                <span className="search-city-region">{city.region}, {city.country}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
