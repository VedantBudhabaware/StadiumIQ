import React, { useState, useEffect } from 'react';
import {
  FaBell, FaExclamationTriangle, FaInfoCircle,
  FaCheckCircle, FaTimes
} from 'react-icons/fa';
import './Alerts.css';

/* --- Static pool of alert messages --------------------------------- */
const ALERT_POOL = [
  { id: 1, type: 'warning',  text: 'Gate B is heavily crowded — use Gate D as alternate.' },
  { id: 2, type: 'info',     text: 'Match starting in 15 minutes. Please take your seats.' },
  { id: 3, type: 'danger',   text: 'Gate 2 is currently at 95% capacity. Avoid this area.' },
  { id: 4, type: 'success',  text: 'Food Court Section 3 queue has reduced to under 5 mins.' },
  { id: 5, type: 'warning',  text: 'West Stand seating area reaching high capacity.' },
  { id: 6, type: 'info',     text: 'VIP parking lot open for premium ticket holders.' },
  { id: 7, type: 'danger',   text: 'Medical team on standby — emergency near North Entrance.' },
  { id: 8, type: 'success',  text: 'Shuttle service available every 10 mins from Gate A.' },
  { id: 9, type: 'info',     text: 'Halftime show starts in 5 minutes at South Stage.' },
  { id: 10, type: 'warning', text: 'Restrooms near Section 12 temporarily out of service.' },
];

const ICONS = {
  warning: <FaExclamationTriangle />,
  info:    <FaInfoCircle />,
  danger:  <FaExclamationTriangle />,
  success: <FaCheckCircle />,
};

/**
 * Alerts — Shows a live, auto-rotating ticker of stadium alerts.
 * Up to `maxVisible` alerts shown simultaneously; new ones cycle in.
 */
const Alerts = ({ maxVisible = 3 }) => {
  const [visible, setVisible] = useState([]);

  /* Seed initial alerts */
  useEffect(() => {
    setVisible(ALERT_POOL.slice(0, maxVisible));
  }, [maxVisible]);

  /* Rotate: every 6 s, swap oldest alert with a fresh one */
  useEffect(() => {
    const timer = setInterval(() => {
      setVisible(prev => {
        const allIds  = prev.map(a => a.id);
        const remaining = ALERT_POOL.filter(a => !allIds.includes(a.id));
        if (!remaining.length) return prev;
        const next = remaining[Math.floor(Math.random() * remaining.length)];
        return [...prev.slice(1), next];
      });
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const dismiss = (id) => {
    setVisible(prev => prev.filter(a => a.id !== id));
  };

  return (
    <section className="alerts-section">
      <div className="alerts-header">
        <span className="alerts-title"><FaBell /> Live Alerts</span>
        <span className="live-dot" />
      </div>
      <div className="alerts-list">
        {visible.map(alert => (
          <div key={alert.id} className={`alert-item alert-${alert.type}`}>
            <span className="alert-icon">{ICONS[alert.type]}</span>
            <span className="alert-text">{alert.text}</span>
            <button
              className="alert-close"
              onClick={() => dismiss(alert.id)}
              aria-label="Dismiss alert"
            >
              <FaTimes />
            </button>
          </div>
        ))}
        {visible.length === 0 && (
          <p className="alerts-empty">No active alerts at the moment.</p>
        )}
      </div>
    </section>
  );
};

export default Alerts;
