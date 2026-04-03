import React, { useMemo } from 'react';
import { useWeather } from '../context/WeatherContext';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, ReferenceLine
} from 'recharts';
import './WeatherChart.css';

const TABS = ['Temperature', 'Precipitation', 'Wind'];

const TAB_CONFIG = {
  Temperature: { key: 'temp', color: '#fcc934', unit: '°', gradient: 'gradTemp' },
  Precipitation: { key: 'precip', color: '#4fc3f7', unit: 'mm', gradient: 'gradPrecip' },
  Wind: { key: 'wind', color: '#80cbc4', unit: ' km/h', gradient: 'gradWind' },
};

function CustomTooltip({ active, payload, label, unit }) {
  if (!active || !payload?.length) return null;
  const d = payload[0]?.payload;
  return (
    <div className="chart-tooltip">
      <p className="tt-time">{label}</p>
      <p className="tt-value">{payload[0]?.value}{unit}</p>
      {d?.condition && <p className="tt-condition">{d.condition}</p>}
    </div>
  );
}

export default function WeatherChart() {
  const { weather, convert, unit, activeTab, setActiveTab, selectedDayIdx } = useWeather();
  if (!weather) return null;

  const cfg = TAB_CONFIG[activeTab];

  const chartData = useMemo(() => {
    const days = weather.forecast.forecastday;
    const day = days[selectedDayIdx];
    if (!day) return [];
    return day.hour.map(h => ({
      time: new Date(h.time).toLocaleTimeString([], { hour: 'numeric', hour12: true }),
      temp: convert(h.temp_c),
      precip: parseFloat(h.precip_mm.toFixed(1)),
      wind: Math.round(h.wind_kph),
      condition: h.condition.text,
    }));
  }, [weather, selectedDayIdx, convert, unit]);

  const nowHour = new Date().getHours();
  const nowLabel = chartData[nowHour]?.time;

  return (
    <div className="chart-section">
      {/* Tab switcher */}
      <div className="chart-tabs" role="tablist" aria-label="Chart type">
        {TABS.map(tab => (
          <button
            key={tab}
            className={`chart-tab ${activeTab === tab ? 'active' : ''}`}
            role="tab"
            aria-selected={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            style={{ '--tab-color': TAB_CONFIG[tab].color }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="chart-container" role="img" aria-label={`${activeTab} chart for selected day`}>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={chartData} margin={{ top: 20, right: 16, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="gradTemp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#fcc934" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#fcc934" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradPrecip" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4fc3f7" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#4fc3f7" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradWind" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#80cbc4" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#80cbc4" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--grid-line)" vertical={false} />
            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              interval={2}
              tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
              tickFormatter={(v) => `${v}${cfg.unit.trim()}`}
            />
            <Tooltip
              content={<CustomTooltip unit={cfg.unit} />}
              cursor={{ stroke: 'var(--text-muted)', strokeWidth: 1, strokeDasharray: '4 4' }}
            />
            {selectedDayIdx === 0 && nowLabel && (
              <ReferenceLine x={nowLabel} stroke="var(--accent)" strokeDasharray="4 4" label={{ value: 'Now', fill: 'var(--accent)', fontSize: 10 }} />
            )}
            <Area
              type="monotone"
              dataKey={cfg.key}
              stroke={cfg.color}
              strokeWidth={2.5}
              fill={`url(#${cfg.gradient})`}
              dot={false}
              activeDot={{ r: 5, fill: cfg.color, stroke: 'var(--card-bg)', strokeWidth: 2 }}
              isAnimationActive={true}
              animationDuration={400}
              animationEasing="ease-out"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
