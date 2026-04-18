import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar    from './components/Navbar';
import Home      from './pages/Home';
import Dashboard from './pages/Dashboard';
import CrowdMap  from './components/CrowdMap';
import QueueStatus from './components/QueueStatus';
import Navigation  from './components/Navigation';
import OrderFood   from './components/OrderFood';
import Alerts    from './components/Alerts';
import './index.css';

/**
 * Wraps a feature component inside a container + alerts strip.
 */
const PageWrapper = ({ children, showAlerts = true }) => (
  <div className="page-wrapper">
    <div className="container">
      {children}
      {showAlerts && (
        <div style={{ marginTop: 48 }}>
          <Alerts maxVisible={2} />
        </div>
      )}
    </div>
  </div>
);

/**
 * App — Root component.
 * Manages dark/light theme via body class and persists to localStorage.
 */
function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem('stadium_theme');
    return stored ? stored === 'dark' : true;   // default: dark
  });

  useEffect(() => {
    document.body.classList.toggle('light', !darkMode);
    localStorage.setItem('stadium_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  return (
    <Router>
      <Navbar darkMode={darkMode} toggleDark={() => setDarkMode(v => !v)} />

      <Routes>
        <Route
          path="/"
          element={<Home />}
        />
        <Route
          path="/crowd-map"
          element={
            <PageWrapper>
              <CrowdMap />
            </PageWrapper>
          }
        />
        <Route
          path="/queue"
          element={
            <PageWrapper>
              <QueueStatus />
            </PageWrapper>
          }
        />
        <Route
          path="/navigation"
          element={
            <PageWrapper>
              <Navigation />
            </PageWrapper>
          }
        />
        <Route
          path="/order"
          element={
            <PageWrapper showAlerts={false}>
              <OrderFood />
            </PageWrapper>
          }
        />
        <Route
          path="/dashboard"
          element={
            <PageWrapper showAlerts={false}>
              <Dashboard />
            </PageWrapper>
          }
        />
        <Route
          path="*"
          element={
            <PageWrapper>
              <div style={{ textAlign: 'center', padding: '80px 0' }}>
                <h2 style={{ fontSize: '4rem', marginBottom: 8 }}>404</h2>
                <p style={{ color: 'var(--text-muted)' }}>Page not found.</p>
              </div>
            </PageWrapper>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
