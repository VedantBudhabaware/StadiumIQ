import React, { useState } from 'react';
import {
  FaCompass, FaArrowRight, FaRoute, FaCheckCircle,
  FaShieldAlt, FaWalking
} from 'react-icons/fa';
import './Navigation.css';

/* ── Location options ─────────────────────────────────────────────── */
const LOCATIONS = [
  'Gate A', 'Gate B', 'Gate C', 'Gate D',
  'North Stand', 'South Stand', 'East Stand', 'West Stand',
  'Food Court A', 'Food Court B', 'Food Court C',
  'VIP Lounge', 'Medical Center', 'Parking Lot', 'Restrooms Block 1',
];

/* ── Route presets for interesting pairs ─────────────────────────── */
const ROUTE_PRESETS = {
  'Gate A-North Stand':    { steps: ['Gate A', 'Main Corridor', 'Escalator 1', 'North Stand'], time: 4,  crowd: 'Low'    },
  'Gate B-South Stand':    { steps: ['Gate B', 'West Wing',     'Stairway 3',  'South Stand'], time: 6,  crowd: 'Medium' },
  'Gate C-Food Court A':   { steps: ['Gate C', 'East Passage',  'Food Bridge', 'Food Court A'], time: 3, crowd: 'Low'    },
  'Gate D-VIP Lounge':     { steps: ['Gate D', 'VIP Corridor',  'Lift B',      'VIP Lounge'],  time: 5,  crowd: 'Low'    },
  'Parking Lot-Gate A':    { steps: ['Parking Lot', 'Entry Road', 'Security Check', 'Gate A'], time: 8,  crowd: 'High'   },
  'Food Court B-East Stand': { steps: ['Food Court B', 'Connect Hall', 'Ramp 2', 'East Stand'], time: 5, crowd: 'Medium' },
};

const pickRoute = (from, to) => {
  const key1 = `${from}-${to}`;
  const key2 = `${to}-${from}`;
  if (ROUTE_PRESETS[key1]) return ROUTE_PRESETS[key1];
  if (ROUTE_PRESETS[key2]) {
    const r = ROUTE_PRESETS[key2];
    return { ...r, steps: [...r.steps].reverse() };
  }
  /* Generic fallback */
  return {
    steps: [from, 'Central Hub', 'Corridor 7', to],
    time:  Math.floor(Math.random() * 8) + 3,
    crowd: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)],
  };
};

const crowdColour = c =>
  c === 'Low' ? '#43e97b' : c === 'Medium' ? '#f7c948' : '#ff4d6d';

/**
 * Navigation — Drop-down From/To selectors + best-path suggestion.
 */
const Navigation = () => {
  const [from,   setFrom]   = useState('');
  const [to,     setTo]     = useState('');
  const [route,  setRoute]  = useState(null);
  const [error,  setError]  = useState('');

  const findRoute = () => {
    if (!from || !to) { setError('Please select both a starting point and a destination.'); return; }
    if (from === to)  { setError('Start and destination cannot be the same.'); return; }
    setError('');
    setRoute(pickRoute(from, to));
  };

  const reset = () => { setFrom(''); setTo(''); setRoute(null); setError(''); };

  return (
    <div className="nav-page">
      <h2 className="section-title"><FaCompass /> Stadium Navigation</h2>
      <p className="section-sub">Find the least-crowded path to your destination instantly.</p>

      {/* ── Form card ── */}
      <div className="card nav-form-card">
        <div className="nav-selectors">
          {/* From */}
          <div className="nav-field">
            <label className="nav-label">📍 From</label>
            <select
              className="nav-select"
              value={from}
              onChange={e => { setFrom(e.target.value); setRoute(null); }}
            >
              <option value="">— Select starting point —</option>
              {LOCATIONS.filter(l => l !== to).map(l => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>

          <div className="nav-arrow"><FaArrowRight /></div>

          {/* To */}
          <div className="nav-field">
            <label className="nav-label">🏁 To</label>
            <select
              className="nav-select"
              value={to}
              onChange={e => { setTo(e.target.value); setRoute(null); }}
            >
              <option value="">— Select destination —</option>
              {LOCATIONS.filter(l => l !== from).map(l => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
        </div>

        {error && <p className="nav-error">{error}</p>}

        <div className="nav-actions">
          <button className="btn btn-primary" onClick={findRoute}>
            <FaRoute /> Find Best Route
          </button>
          {route && (
            <button className="btn btn-ghost" onClick={reset}>Clear</button>
          )}
        </div>
      </div>

      {/* ── Result ── */}
      {route && (
        <div className="route-result card animate-fade">
          {/* Header */}
          <div className="route-result-header">
            <span className="route-title">
              <FaCheckCircle style={{ color: '#43e97b' }} /> Best Route Found
            </span>
            <span
              className="route-crowd-badge"
              style={{ background: `${crowdColour(route.crowd)}22`, color: crowdColour(route.crowd) }}
            >
              <FaShieldAlt /> {route.crowd} Crowd
            </span>
          </div>

          {/* Meta */}
          <div className="route-meta">
            <span><FaWalking /> Est. walk: <strong>{route.time} min</strong></span>
            <span>🛡️ Least crowded path selected</span>
          </div>

          {/* Step-by-step */}
          <div className="route-steps">
            {route.steps.map((step, i) => (
              <React.Fragment key={i}>
                <div className={`route-step ${i === 0 ? 'step-start' : ''} ${i === route.steps.length - 1 ? 'step-end' : ''}`}>
                  <div className="step-dot" />
                  <div className="step-label">{step}</div>
                </div>
                {i < route.steps.length - 1 && <div className="step-connector" />}
              </React.Fragment>
            ))}
          </div>

          {/* Tip */}
          <p className="route-tip">
            💡 Tip: Follow the green lane indicators on the floor for this route.
          </p>
        </div>
      )}

      {/* ── Quick presets ── */}
      <div className="nav-presets">
        <h4 className="presets-title">Popular Routes</h4>
        <div className="grid-3">
          {Object.entries(ROUTE_PRESETS).slice(0, 6).map(([key, r]) => {
            const [f, t] = key.split('-');
            return (
              <div
                key={key}
                className="preset-card card"
                onClick={() => { setFrom(f); setTo(t); setRoute(r); setError(''); }}
              >
                <div className="preset-route">{f} → {t}</div>
                <div className="preset-meta">
                  <span><FaWalking /> {r.time} min</span>
                  <span style={{ color: crowdColour(r.crowd) }}>● {r.crowd}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Navigation;
