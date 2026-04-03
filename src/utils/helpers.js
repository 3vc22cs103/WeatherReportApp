// Weather condition code → icon mapper for WeatherAPI.com
export function getWeatherIcon(code, isDay = 1) {
  if (!code) return '🌡️';
  const day = isDay !== 0;

  const icons = {
    1000: day ? '☀️' : '🌙',
    1003: '⛅',
    1006: '☁️',
    1009: '☁️',
    1030: '🌫️',
    1063: '🌦️',
    1066: '🌨️',
    1069: '🌧️',
    1072: '🌧️',
    1087: '⛈️',
    1114: '🌨️',
    1117: '🌨️',
    1135: '🌫️',
    1147: '🌫️',
    1150: '🌦️',
    1153: '🌦️',
    1168: '🌧️',
    1171: '🌧️',
    1180: '🌦️',
    1183: '🌧️',
    1186: '🌧️',
    1189: '🌧️',
    1192: '⛈️',
    1195: '⛈️',
    1198: '🌧️',
    1201: '🌧️',
    1204: '🌨️',
    1207: '🌨️',
    1210: '🌨️',
    1213: '🌨️',
    1216: '🌨️',
    1219: '❄️',
    1222: '❄️',
    1225: '❄️',
    1237: '🌨️',
    1240: '🌦️',
    1243: '⛈️',
    1246: '⛈️',
    1249: '🌨️',
    1252: '🌨️',
    1255: '🌨️',
    1258: '❄️',
    1261: '🌨️',
    1264: '🌨️',
    1273: '⛈️',
    1276: '⛈️',
    1279: '⛈️',
    1282: '⛈️',
  };

  return icons[code] || '🌡️';
}

export function getMoonPhaseIcon(phase) {
  const phases = {
    'New Moon': '🌑',
    'Waxing Crescent': '🌒',
    'First Quarter': '🌓',
    'Waxing Gibbous': '🌔',
    'Full Moon': '🌕',
    'Waning Gibbous': '🌖',
    'Last Quarter': '🌗',
    'Waning Crescent': '🌘',
  };
  return phases[phase] || '🌙';
}

export function getAQIInfo(aqi) {
  if (aqi <= 50) return { label: 'Good', color: '#4caf50', bg: '#e8f5e9' };
  if (aqi <= 100) return { label: 'Moderate', color: '#ff9800', bg: '#fff3e0' };
  if (aqi <= 150) return { label: 'Unhealthy for Sensitive', color: '#ff5722', bg: '#fbe9e7' };
  if (aqi <= 200) return { label: 'Unhealthy', color: '#f44336', bg: '#ffebee' };
  if (aqi <= 300) return { label: 'Very Unhealthy', color: '#9c27b0', bg: '#f3e5f5' };
  return { label: 'Hazardous', color: '#7b1fa2', bg: '#ede7f6' };
}

export function getUVInfo(uv) {
  if (uv <= 2) return { label: 'Low', color: '#4caf50' };
  if (uv <= 5) return { label: 'Moderate', color: '#ff9800' };
  if (uv <= 7) return { label: 'High', color: '#ff5722' };
  if (uv <= 10) return { label: 'Very High', color: '#f44336' };
  return { label: 'Extreme', color: '#9c27b0' };
}

export function formatTime(timeStr) {
  const d = new Date(timeStr);
  return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true });
}

export function formatHour(timeStr) {
  const d = new Date(timeStr);
  return d.toLocaleTimeString([], { hour: 'numeric', hour12: true });
}

export function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

export function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
}

export function getDayName(dateStr, idx) {
  if (idx === 0) return 'Today';
  if (idx === 1) return 'Tomorrow';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString([], { weekday: 'short' });
}
