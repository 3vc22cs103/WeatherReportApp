import React, { Component } from 'react';
import { WeatherProvider, useWeather } from './context/WeatherContext';
import Navbar from './components/Navbar';
import HeroCard from './components/HeroCard';
import WeatherChart from './components/WeatherChart';
import ForecastStrip from './components/ForecastStrip';
import SunriseSunset from './components/SunriseSunset';
import AirQuality from './components/AirQuality';
import { UVCard, VisibilityPressureCard, HumidityCard } from './components/DetailPanels';
import SavedLocations from './components/SavedLocations';
import { SkeletonWeatherCard } from './components/SkeletonLoader';
import './index.css';

// ── Error Boundary ────────────────────────────────────
class ErrorBoundary extends Component {
  state = { hasError: false, error: null };
  static getDerivedStateFromError(error) { return { hasError: true, error }; }
  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <div className="error-icon">⛈️</div>
          <h1 className="error-title">Something went wrong</h1>
          <p className="error-msg">{this.state.error?.message || 'An unexpected error occurred.'}</p>
          <button className="error-retry" onClick={() => { this.setState({ hasError: false }); window.location.reload(); }}>
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// ── API Error Banner ──────────────────────────────────
function ErrorBanner() {
  const { error, loadWeather, weather } = useWeather();
  if (!error) return null;
  return (
    <div className="error-boundary" style={{ minHeight: weather ? 'auto' : '60vh' }}>
      <div className="error-icon">🌩️</div>
      <h2 className="error-title">Couldn't load weather</h2>
      <p className="error-msg">{error}</p>
      <button className="error-retry" onClick={() => loadWeather('London')}>
        Try Default Location
      </button>
    </div>
  );
}

// ── Main Weather Content ───────────────────────────────
function WeatherContent() {
  const { weather, loading, error } = useWeather();

  if (loading && !weather) return <SkeletonWeatherCard />;
  if (error && !weather) return <ErrorBanner />;

  return (
    <>
      <SavedLocations />

      <div className="fade-in fade-in-1">
        <HeroCard />
      </div>

      <div className="fade-in fade-in-2">
        <WeatherChart />
      </div>

      <div className="fade-in fade-in-3">
        <ForecastStrip />
      </div>

      {/* Detail panels row 1 */}
      <div className="panels-grid fade-in fade-in-4">
        <SunriseSunset />
        <AirQuality />
      </div>

      {/* Detail panels row 2 */}
      <div className="panels-grid-3 fade-in fade-in-5">
        <UVCard />
        <VisibilityPressureCard />
        <HumidityCard />
      </div>

      {error && <ErrorBanner />}
    </>
  );
}

// ── App Root ──────────────────────────────────────────
export default function App() {
  return (
    <ErrorBoundary>
      <WeatherProvider>
        <div className="app-root">
          <Navbar />
          <main className="page-content" id="main-content">
            <WeatherContent />
          </main>
          <footer style={{ textAlign: 'center', padding: '16px', fontSize: '12px', color: 'var(--text-muted)' }}>
            Powered by <a href="https://www.weatherapi.com" style={{ color: 'var(--accent)' }} target="_blank" rel="noreferrer">WeatherAPI.com</a>
          </footer>
        </div>
      </WeatherProvider>
    </ErrorBoundary>
  );
}
