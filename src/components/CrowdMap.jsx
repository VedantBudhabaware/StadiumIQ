import React, { useState, useEffect } from 'react';
import { FaMapMarkedAlt, FaSyncAlt, FaUsers } from 'react-icons/fa';
import './CrowdMap.css';

/* ── Zone definitions ─────────────────────────────────────────────── */
const INITIAL_ZONES = [
  { id: 'ga',  label: 'Gate A',         row: 0, col: 0, span: 1 },
  { id: 'gb',  label: 'Gate B',         row: 0, col: 1, span: 1 },
  { id: 'gc',  label: 'Gate C',         row: 0, col: 2, span: 1 },
  { id: 'ns',  label: 'North Stand',    row: 1, col: 0, span: 3 },
  { id: 'ws',  label: 'West Stand',     row: 2, col: 0, span: 1 },
  { id: 'field', label: '⚽ FIELD',     row: 2, col: 1, span: 1, isField: true },
  { id: 'es',  label: 'East Stand',     row: 2, col: 2, span: 1 },
  { id: 'ss',  label: 'South Stand',    row: 3, col: 0, span: 3 },
  { id: 'fc',  label: 'Food Court',     row: 4, col: 0, span: 1 },
  { id: 'med', label: 'Medical',        row: 4, col: 1, span: 1 },
  { id: 'park',label: 'Parking',        row: 4, col: 2, span: 1 },
];

/* Assign a random crowd percentage to each zone (excluding field) */
const randomCrowd = () => Math.floor(Math.random() * 100);

const getCrowdLevel = pct => {
  if (pct < 40) return 'low';
  if (pct < 70) return 'medium';
  return 'high';
};

const getCrowdLabel = level => ({ low: 'Low', medium: 'Medium', high: 'High' }[level]);

/**
 * CrowdMap — Live colour-coded stadium zone map.
 * Crowd levels refresh every 4 seconds via setInterval.
 */
const CrowdMap = () => {
  const [zones, setZones] = useState(() =>
    INITIAL_ZONES.map(z => ({ ...z, pct: z.isField ? null : randomCrowd() }))
  );
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [pulse, setPulse] = useState(false);

  /* Real-time simulation */
  useEffect(() => {
    const interval = setInterval(() => {
      setZones(prev =>
        prev.map(z =>
          z.isField ? z : { ...z, pct: Math.max(0, Math.min(100, z.pct + (Math.random() * 20 - 10) | 0)) }
        )
      );
      setLastUpdated(new Date());
      setPulse(true);
      setTimeout(() => setPulse(false), 600);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const manualRefresh = () => {
    setZones(prev => prev.map(z => z.isField ? z : { ...z, pct: randomCrowd() }));
    setLastUpdated(new Date());
  };

  const counts = zones.reduce((acc, z) => {
    if (z.isField) return acc;
    acc[getCrowdLevel(z.pct)]++;
    return acc;
  }, { low: 0, medium: 0, high: 0 });

  return (
    <div className="crowd-page">
      {/* ── Header ── */}
      <div className="crowd-header">
        <div>
          <h2 className="section-title"><FaMapMarkedAlt /> Crowd Map</h2>
          <p className="section-sub">Real-time zone density — auto-refreshing every 4 s</p>
        </div>
        <button className="btn btn-outline" onClick={manualRefresh}>
          <FaSyncAlt className={pulse ? 'spin' : ''} /> Refresh
        </button>
      </div>

      {/* ── Legend ── */}
      <div className="crowd-legend">
        <span className="legend-item legend-low">  <span className="legend-dot" />Low  ({counts.low})</span>
        <span className="legend-item legend-med">  <span className="legend-dot" />Medium ({counts.medium})</span>
        <span className="legend-item legend-high"> <span className="legend-dot" />High  ({counts.high})</span>
        <span className="legend-time">Updated: {lastUpdated.toLocaleTimeString()}</span>
      </div>

      {/* ── Stadium grid ── */}
      <div className="stadium-grid">
        {zones.map(zone => {
          const level = zone.isField ? 'field' : getCrowdLevel(zone.pct);
          return (
            <div
              key={zone.id}
              className={`zone zone-${level} ${zone.span === 3 ? 'zone-full' : ''} ${pulse && !zone.isField ? 'zone-pulse' : ''}`}
              style={{ gridColumn: zone.span === 3 ? '1 / -1' : undefined }}
            >
              <span className="zone-label">{zone.label}</span>
              {!zone.isField && (
                <>
                  <div className="zone-pct">{zone.pct}%</div>
                  <div className="zone-bar">
                    <div className="zone-bar-fill" style={{ width: `${zone.pct}%` }} />
                  </div>
                  <span className={`badge badge-${level === 'low' ? 'green' : level === 'medium' ? 'yellow' : 'red'}`}>
                    <FaUsers /> {getCrowdLabel(level)}
                  </span>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* ── Zone detail cards ── */}
      <div className="zone-cards grid-3">
        {zones.filter(z => !z.isField).map(z => {
          const level = getCrowdLevel(z.pct);
          return (
            <div key={z.id} className={`card zone-card zone-card-${level}`}>
              <div className="zone-card-top">
                <span className="zone-card-name">{z.label}</span>
                <span className={`badge badge-${level === 'low' ? 'green' : level === 'medium' ? 'yellow' : 'red'}`}>
                  {getCrowdLabel(level)}
                </span>
              </div>
              <div className="zone-card-pct">{z.pct}%</div>
              <div className="zone-card-bar">
                <div className="zone-card-fill" style={{ width: `${z.pct}%`, background: level === 'low' ? 'var(--crowd-low)' : level === 'medium' ? 'var(--crowd-med)' : 'var(--crowd-high)' }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CrowdMap;
