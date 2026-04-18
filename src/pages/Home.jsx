import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaMapMarkedAlt, FaClock, FaCompass, FaUtensils,
  FaBell, FaTachometerAlt, FaArrowRight, FaCheckCircle,
  FaUsers, FaBolt, FaShieldAlt
} from 'react-icons/fa';
import Alerts from '../components/Alerts';
import './Home.css';

/* ── Feature cards ── */
const FEATURES = [
  {
    to: '/crowd-map',
    icon: <FaMapMarkedAlt />,
    color: '#6c63ff',
    title: 'Crowd Map',
    desc: 'Live colour-coded stadium zones showing real-time density.',
  },
  {
    to: '/queue',
    icon: <FaClock />,
    color: '#43e97b',
    title: 'Queue Status',
    desc: 'Track food stall wait times & pick the shortest queue.',
  },
  {
    to: '/navigation',
    icon: <FaCompass />,
    color: '#f7c948',
    title: 'Smart Navigation',
    desc: 'Least-crowded path suggested between any two zones.',
  },
  {
    to: '/order',
    icon: <FaUtensils />,
    color: '#ff6b6b',
    title: 'Order Food',
    desc: 'Order directly from your seat — delivered to you.',
  },
  {
    to: '/crowd-map',
    icon: <FaBell />,
    color: '#43b5e9',
    title: 'Live Alerts',
    desc: 'Real-time stadium announcements and safety warnings.',
  },
  {
    to: '/dashboard',
    icon: <FaTachometerAlt />,
    color: '#a78bfa',
    title: 'Admin Dashboard',
    desc: 'Monitor analytics and manually update crowd & queue data.',
  },
];

/* ── Stats ── */
const STATS = [
  { icon: <FaUsers />,     value: '62,400', label: 'Stadium Capacity'  },
  { icon: <FaBolt />,      value: '<3 s',   label: 'Update Interval'   },
  { icon: <FaCheckCircle />, value: '99.9%', label: 'Uptime'           },
  { icon: <FaShieldAlt />, value: '24 / 7', label: 'Active Monitoring' },
];

/**
 * Home — Landing page with hero, features, stats, and alerts.
 */
const Home = () => (
  <div className="home-page">
    {/* ══ Hero ══════════════════════════════════════════════════════ */}
    <section className="hero">
      <div className="hero-bg" />          {/* animated gradient blob */}
      <div className="container hero-inner">
        <div className="hero-badge">
          <span className="live-dot" />
          System Live — Match Day Active
        </div>

        <h1 className="hero-title">
          Smart Stadium
          <span className="hero-gradient"> Experience</span>
          <br />System
        </h1>

        <p className="hero-desc">
          Real-time crowd intelligence, instant navigation, zero-wait food ordering,
          and dynamic alerts — all in one seamless stadium companion.
        </p>

        <div className="hero-actions">
          <Link to="/crowd-map" className="btn btn-primary hero-btn">
            View Crowd Map <FaArrowRight />
          </Link>
          <Link to="/order" className="btn btn-outline hero-btn">
            Order Food <FaUtensils />
          </Link>
          <Link to="/dashboard" className="btn btn-ghost hero-btn">
            Dashboard <FaTachometerAlt />
          </Link>
        </div>
      </div>

      {/* floating card */}
      <div className="hero-float-card animate-float">
        <span style={{ color: '#43e97b', fontSize: '1.2rem' }}>⚽</span>
        <div>
          <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Gate A — Low Crowd</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Est. wait: 2 min · Updated live</div>
        </div>
        <span className="live-dot" />
      </div>
    </section>

    {/* ══ Stats ═════════════════════════════════════════════════════ */}
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {STATS.map((s, i) => (
            <div key={i} className="stat-pill">
              <span className="stat-pill-icon">{s.icon}</span>
              <span className="stat-pill-value">{s.value}</span>
              <span className="stat-pill-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ══ Features ══════════════════════════════════════════════════ */}
    <section className="features-section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2 className="section-title" style={{ display: 'inline-block' }}>Platform Features</h2>
          <p className="section-sub">Everything you need to enjoy a seamless stadium experience.</p>
        </div>

        <div className="features-grid">
          {FEATURES.map((f, i) => (
            <Link key={i} to={f.to} className="feature-card card">
              <div className="feature-icon" style={{ background: `${f.color}22`, color: f.color }}>
                {f.icon}
              </div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
              <span className="feature-link" style={{ color: f.color }}>
                Explore <FaArrowRight />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* ══ Live Alerts strip ═════════════════════════════════════════ */}
    <section className="home-alerts-section">
      <div className="container">
        <Alerts maxVisible={3} />
      </div>
    </section>

    {/* ══ CTA ═══════════════════════════════════════════════════════ */}
    <section className="cta-section">
      <div className="container">
        <div className="cta-card">
          <div className="cta-glow" />
          <h2 className="cta-title">Ready for a smarter stadium day?</h2>
          <p className="cta-desc">Explore all features and never miss a moment.</p>
          <div className="cta-actions">
            <Link to="/crowd-map" className="btn btn-primary">Get Started <FaArrowRight /></Link>
            <Link to="/navigation" className="btn btn-outline">Plan Route <FaCompass /></Link>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default Home;
