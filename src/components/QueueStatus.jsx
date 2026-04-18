import React, { useState, useEffect } from 'react';
import { FaClock, FaSyncAlt, FaFire, FaStar, FaCheck } from 'react-icons/fa';
import './QueueStatus.css';

/* ── Stall data ──────────────────────────────────────────────────── */
const STALLS = [
  { id: 1, name: 'Burger Palace',    emoji: '🍔', section: 'Food Court A', baseWait: 8  },
  { id: 2, name: 'Pizza Station',    emoji: '🍕', section: 'Food Court A', baseWait: 14 },
  { id: 3, name: 'Grillmaster BBQ',  emoji: '🥩', section: 'Food Court B', baseWait: 20 },
  { id: 4, name: 'Taco Express',     emoji: '🌮', section: 'Food Court B', baseWait: 6  },
  { id: 5, name: 'Sushi Den',        emoji: '🍣', section: 'Food Court C', baseWait: 18 },
  { id: 6, name: 'Noodle House',     emoji: '🍜', section: 'Food Court C', baseWait: 11 },
  { id: 7, name: 'Ice Cream Corner', emoji: '🍦', section: 'Food Court D', baseWait: 4  },
  { id: 8, name: 'Coffee Hub',       emoji: '☕', section: 'Food Court D', baseWait: 9  },
];

const randomWait = base =>
  Math.max(1, base + (Math.floor(Math.random() * 11) - 5));

const getWaitClass = w => {
  if (w <= 7)   return 'wait-low';
  if (w <= 15)  return 'wait-med';
  return 'wait-high';
};

/**
 * QueueStatus — Displays live-updating queue times for food stalls.
 * Highlights the shortest queue in green.
 */
const QueueStatus = () => {
  const [stalls, setStalls]   = useState(() =>
    STALLS.map(s => ({ ...s, wait: randomWait(s.baseWait) }))
  );
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const refresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setStalls(prev => prev.map(s => ({ ...s, wait: randomWait(s.baseWait) })));
      setLastUpdated(new Date());
      setRefreshing(false);
    }, 500);
  };

  /* Auto-refresh every 10 seconds */
  useEffect(() => {
    const interval = setInterval(refresh, 10000);
    return () => clearInterval(interval);
  }, []);

  const minWait     = Math.min(...stalls.map(s => s.wait));
  const sortedStalls = [...stalls].sort((a, b) => a.wait - b.wait);

  return (
    <div className="queue-page">
      {/* ── Header ── */}
      <div className="queue-header">
        <div>
          <h2 className="section-title"><FaClock /> Queue Status</h2>
          <p className="section-sub">Live food stall waiting times — refreshes every 10 s</p>
        </div>
        <button className="btn btn-outline" onClick={refresh} disabled={refreshing}>
          <FaSyncAlt className={refreshing ? 'spin' : ''} />
          {refreshing ? 'Refreshing…' : 'Refresh'}
        </button>
      </div>

      {/* ── Stats row ── */}
      <div className="queue-stats grid-4">
        <div className="card stat-card">
          <span className="stat-icon" style={{ color: 'var(--crowd-low)' }}><FaCheck /></span>
          <span className="stat-value">
            {sortedStalls[0]?.name.split(' ')[0]}
          </span>
          <span className="stat-label">Shortest Queue</span>
        </div>
        <div className="card stat-card">
          <span className="stat-icon" style={{ color: 'var(--crowd-low)' }}><FaClock /></span>
          <span className="stat-value">{minWait} min</span>
          <span className="stat-label">Lowest Wait</span>
        </div>
        <div className="card stat-card">
          <span className="stat-icon" style={{ color: 'var(--crowd-med)' }}><FaClock /></span>
          <span className="stat-value">
            {Math.round(stalls.reduce((s,x) => s + x.wait, 0) / stalls.length)} min
          </span>
          <span className="stat-label">Avg. Wait</span>
        </div>
        <div className="card stat-card">
          <span className="stat-icon" style={{ color: 'var(--crowd-high)' }}><FaFire /></span>
          <span className="stat-value">{Math.max(...stalls.map(s => s.wait))} min</span>
          <span className="stat-label">Highest Wait</span>
        </div>
      </div>

      {/* ── Stall list ── */}
      <div className="stall-list">
        {sortedStalls.map((stall, idx) => {
          const isBest = stall.wait === minWait;
          const wc     = getWaitClass(stall.wait);
          return (
            <div key={stall.id} className={`stall-card ${isBest ? 'stall-best' : ''}`}>
              <div className="stall-rank">#{idx + 1}</div>
              <div className="stall-emoji">{stall.emoji}</div>
              <div className="stall-info">
                <div className="stall-name">
                  {stall.name}
                  {isBest && <span className="best-badge"><FaStar /> Best</span>}
                </div>
                <div className="stall-section">{stall.section}</div>
              </div>
              <div className={`stall-wait ${wc}`}>
                <span className="wait-num">{stall.wait}</span>
                <span className="wait-unit">min</span>
              </div>
              <div className="stall-bar-wrap">
                <div
                  className={`stall-bar ${wc}`}
                  style={{ width: `${Math.min(100, (stall.wait / 25) * 100)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <p className="queue-footer">Last updated: {lastUpdated.toLocaleTimeString()}</p>
    </div>
  );
};

export default QueueStatus;
