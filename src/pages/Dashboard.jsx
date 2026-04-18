import React, { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, ArcElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import {
  FaTachometerAlt, FaUsers, FaClock, FaMapMarkedAlt,
  FaEdit, FaCheck, FaBell
} from 'react-icons/fa';
import './Dashboard.css';

/* Register Chart.js components */
ChartJS.register(
  CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, ArcElement, Title, Tooltip, Legend, Filler
);

/* ── Initial admin-editable state ─────────────────────────────────── */
const INIT_ZONES = [
  { id: 'ga',  name: 'Gate A',      pct: 45 },
  { id: 'gb',  name: 'Gate B',      pct: 78 },
  { id: 'gc',  name: 'Gate C',      pct: 22 },
  { id: 'ns',  name: 'North Stand', pct: 91 },
  { id: 'ss',  name: 'South Stand', pct: 56 },
];
const INIT_QUEUES = [
  { id: 1, name: 'Burger Palace',   wait: 10 },
  { id: 2, name: 'Pizza Station',   wait: 18 },
  { id: 3, name: 'Taco Express',    wait: 5  },
  { id: 4, name: 'Noodle House',    wait: 13 },
];

const CHART_OPT = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { labels: { color: '#a0a8cc', font: { family: 'Inter' } } } },
  scales: {
    x: { ticks: { color: '#a0a8cc' }, grid: { color: 'rgba(255,255,255,0.05)' } },
    y: { ticks: { color: '#a0a8cc' }, grid: { color: 'rgba(255,255,255,0.05)' } },
  },
};

const rnd = (base, spread = 15) =>
  Math.max(0, Math.min(100, base + Math.floor(Math.random() * spread * 2) - spread));

/**
 * Dashboard — Admin view with editable crowd/queue tables + charts.
 */
const Dashboard = () => {
  const [zones,  setZones]  = useState(INIT_ZONES);
  const [queues, setQueues] = useState(INIT_QUEUES);
  const [editingZone,  setEditingZone]  = useState(null);
  const [editingQueue, setEditingQueue] = useState(null);

  /* Live sparkline data — 8 time points */
  const [history, setHistory] = useState(() =>
    Array.from({ length: 8 }, (_, i) => ({
      label: `T-${(7 - i) * 4}m`,
      gateA: rnd(50), gateB: rnd(70), gateC: rnd(30),
    }))
  );

  /* Append new point every 5 s */
  useEffect(() => {
    const id = setInterval(() => {
      setHistory(prev => [
        ...prev.slice(1),
        { label: 'Now', gateA: rnd(50), gateB: rnd(70), gateC: rnd(30) },
      ]);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  /* ── Chart data ── */
  const barData = {
    labels: zones.map(z => z.name),
    datasets: [{
      label: 'Crowd %',
      data: zones.map(z => z.pct),
      backgroundColor: zones.map(z =>
        z.pct < 40 ? 'rgba(67,233,123,0.7)' : z.pct < 70 ? 'rgba(247,201,72,0.7)' : 'rgba(255,77,109,0.7)'
      ),
      borderRadius: 6,
    }],
  };

  const lineData = {
    labels: history.map(h => h.label),
    datasets: [
      { label: 'Gate A', data: history.map(h => h.gateA), borderColor: '#6c63ff', backgroundColor: 'rgba(108,99,255,0.12)', fill: true, tension: 0.4 },
      { label: 'Gate B', data: history.map(h => h.gateB), borderColor: '#ff6b6b', backgroundColor: 'rgba(255,107,107,0.08)', fill: true, tension: 0.4 },
      { label: 'Gate C', data: history.map(h => h.gateC), borderColor: '#43e97b', backgroundColor: 'rgba(67,233,123,0.08)', fill: true, tension: 0.4 },
    ],
  };

  const doughnutData = {
    labels: ['Low (<40%)', 'Medium (40-70%)', 'High (>70%)'],
    datasets: [{
      data: [
        zones.filter(z => z.pct < 40).length,
        zones.filter(z => z.pct >= 40 && z.pct < 70).length,
        zones.filter(z => z.pct >= 70).length,
      ],
      backgroundColor: ['rgba(67,233,123,0.8)', 'rgba(247,201,72,0.8)', 'rgba(255,77,109,0.8)'],
      borderWidth: 2,
      borderColor: 'var(--bg)',
    }],
  };

  /* ── Zone inline edit ── */
  const saveZone = (id, newPct) => {
    setZones(prev => prev.map(z => z.id === id ? { ...z, pct: Number(newPct) } : z));
    setEditingZone(null);
  };
  const saveQueue = (id, newWait) => {
    setQueues(prev => prev.map(q => q.id === id ? { ...q, wait: Number(newWait) } : q));
    setEditingQueue(null);
  };

  const totalVisitors = Math.round(zones.reduce((s, z) => s + z.pct, 0) / zones.length * 624);

  return (
    <div className="dash-page">
      <h2 className="section-title"><FaTachometerAlt /> Admin Dashboard</h2>
      <p className="section-sub">Monitor and manually control crowd & queue data.</p>

      {/* ── KPI row ── */}
      <div className="kpi-grid">
        {[
          { icon: <FaUsers />,       label: 'Est. Visitors',    value: totalVisitors.toLocaleString(), color: '#6c63ff' },
          { icon: <FaMapMarkedAlt />,label: 'High-Crowd Zones', value: zones.filter(z => z.pct >= 70).length, color: '#ff4d6d' },
          { icon: <FaClock />,       label: 'Avg. Queue (min)', value: Math.round(queues.reduce((s, q) => s + q.wait, 0) / queues.length), color: '#f7c948' },
          { icon: <FaBell />,        label: 'Active Alerts',    value: 3, color: '#43b5e9' },
        ].map((k, i) => (
          <div key={i} className="kpi-card card">
            <div className="kpi-icon" style={{ color: k.color, background: `${k.color}18` }}>{k.icon}</div>
            <div className="kpi-value" style={{ color: k.color }}>{k.value}</div>
            <div className="kpi-label">{k.label}</div>
          </div>
        ))}
      </div>

      {/* ── Charts row ── */}
      <div className="charts-grid">
        <div className="card chart-card">
          <h4 className="chart-title">Zone Crowd Levels</h4>
          <div className="chart-wrap"><Bar data={barData} options={CHART_OPT} /></div>
        </div>
        <div className="card chart-card">
          <h4 className="chart-title">Gate Traffic (Live)</h4>
          <div className="chart-wrap"><Line data={lineData} options={CHART_OPT} /></div>
        </div>
        <div className="card chart-card chart-card--sm">
          <h4 className="chart-title">Crowd Distribution</h4>
          <div className="chart-wrap"><Doughnut data={doughnutData} options={{ ...CHART_OPT, scales: undefined }} /></div>
        </div>
      </div>

      {/* ── Admin tables ── */}
      <div className="admin-tables">
        {/* Zone editor */}
        <div className="card admin-table-card">
          <h4 className="chart-title"><FaMapMarkedAlt /> Crowd Levels — Edit</h4>
          <table className="admin-table">
            <thead>
              <tr><th>Zone</th><th>Crowd %</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {zones.map(z => (
                <tr key={z.id}>
                  <td>{z.name}</td>
                  <td>
                    {editingZone === z.id
                      ? <input
                          type="number" min="0" max="100"
                          defaultValue={z.pct}
                          className="admin-input"
                          id={`zone-input-${z.id}`}
                        />
                      : <span className="zone-pct-val">{z.pct}%</span>
                    }
                  </td>
                  <td>
                    <span className={`badge ${z.pct < 40 ? 'badge-green' : z.pct < 70 ? 'badge-yellow' : 'badge-red'}`}>
                      {z.pct < 40 ? 'Low' : z.pct < 70 ? 'Medium' : 'High'}
                    </span>
                  </td>
                  <td>
                    {editingZone === z.id
                      ? <button className="btn btn-primary admin-btn" onClick={() => saveZone(z.id, document.getElementById(`zone-input-${z.id}`).value)}>
                          <FaCheck />
                        </button>
                      : <button className="btn btn-ghost admin-btn" onClick={() => setEditingZone(z.id)}>
                          <FaEdit />
                        </button>
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Queue editor */}
        <div className="card admin-table-card">
          <h4 className="chart-title"><FaClock /> Queue Times — Edit</h4>
          <table className="admin-table">
            <thead>
              <tr><th>Stall</th><th>Wait (min)</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {queues.map(q => (
                <tr key={q.id}>
                  <td>{q.name}</td>
                  <td>
                    {editingQueue === q.id
                      ? <input
                          type="number" min="0" max="60"
                          defaultValue={q.wait}
                          className="admin-input"
                          id={`queue-input-${q.id}`}
                        />
                      : <span>{q.wait} min</span>
                    }
                  </td>
                  <td>
                    <span className={`badge ${q.wait <= 7 ? 'badge-green' : q.wait <= 15 ? 'badge-yellow' : 'badge-red'}`}>
                      {q.wait <= 7 ? 'Short' : q.wait <= 15 ? 'Medium' : 'Long'}
                    </span>
                  </td>
                  <td>
                    {editingQueue === q.id
                      ? <button className="btn btn-primary admin-btn" onClick={() => saveQueue(q.id, document.getElementById(`queue-input-${q.id}`).value)}>
                          <FaCheck />
                        </button>
                      : <button className="btn btn-ghost admin-btn" onClick={() => setEditingQueue(q.id)}>
                          <FaEdit />
                        </button>
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
