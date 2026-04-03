import React from 'react';
import './SkeletonLoader.css';

export function SkeletonBlock({ width = '100%', height = 20, borderRadius = 8, style = {} }) {
  return (
    <div
      className="skeleton-block"
      style={{ width, height, borderRadius, ...style }}
      aria-hidden="true"
    />
  );
}

export function SkeletonWeatherCard() {
  return (
    <div className="skeleton-card" aria-label="Loading weather data">
      <div className="skeleton-header">
        <SkeletonBlock width={200} height={16} />
        <SkeletonBlock width={280} height={36} borderRadius={24} />
      </div>
      <div className="skeleton-main">
        <div className="skeleton-left">
          <SkeletonBlock width={80} height={80} borderRadius={50} />
          <div>
            <SkeletonBlock width={160} height={72} borderRadius={8} />
            <SkeletonBlock width={200} height={16} style={{ marginTop: 8 }} />
            <SkeletonBlock width={180} height={16} style={{ marginTop: 8 }} />
          </div>
        </div>
        <div className="skeleton-right">
          <SkeletonBlock width={120} height={32} />
          <SkeletonBlock width={160} height={16} style={{ marginTop: 8 }} />
          <SkeletonBlock width={140} height={16} style={{ marginTop: 8 }} />
        </div>
      </div>
      <div className="skeleton-tabs">
        {[1,2,3].map(i => <SkeletonBlock key={i} width={100} height={36} borderRadius={4} />)}
      </div>
      <SkeletonBlock width="100%" height={180} borderRadius={12} style={{ marginTop: 16 }} />
      <div className="skeleton-forecast">
        {[1,2,3,4,5,6,7].map(i => (
          <div key={i} className="skeleton-forecast-item">
            <SkeletonBlock width={40} height={14} />
            <SkeletonBlock width={40} height={40} borderRadius={50} style={{ marginTop: 8 }} />
            <SkeletonBlock width={50} height={16} style={{ marginTop: 8 }} />
          </div>
        ))}
      </div>
    </div>
  );
}
