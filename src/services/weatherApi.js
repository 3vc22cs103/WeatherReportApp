const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = import.meta.env.VITE_WEATHER_API_BASE_URL;
const CACHE_TTL = 10 * 60 * 1000; // 10 minutes

function getCached(key) {
  try {
    const item = sessionStorage.getItem(key);
    if (!item) return null;
    const { data, timestamp } = JSON.parse(item);
    if (Date.now() - timestamp > CACHE_TTL) {
      sessionStorage.removeItem(key);
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

function setCache(key, data) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ data, timestamp: Date.now() }));
  } catch {
    // Ignore storage errors
  }
}

async function apiFetch(endpoint, params = {}) {
  const queryParams = new URLSearchParams({ key: API_KEY, ...params });
  const cacheKey = `weather_${endpoint}_${queryParams.toString()}`;
  
  const cached = getCached(cacheKey);
  if (cached) return cached;

  const url = `${BASE_URL}/${endpoint}?${queryParams}`;
  const res = await fetch(url);
  
  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData?.error?.message || `API error ${res.status}`);
  }
  
  const data = await res.json();
  setCache(cacheKey, data);
  return data;
}

export async function fetchForecast(query, days = 7) {
  return apiFetch('forecast.json', { q: query, days, aqi: 'yes', alerts: 'yes' });
}

export async function fetchSearch(query) {
  return apiFetch('search.json', { q: query });
}

export async function fetchHistory(query, dt) {
  return apiFetch('history.json', { q: query, dt });
}

export async function fetchAstronomy(query, dt) {
  return apiFetch('astronomy.json', { q: query, dt });
}
