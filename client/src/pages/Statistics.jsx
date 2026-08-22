import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Percent, CheckCircle, XCircle, Calendar } from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import { getDashboardStatsApi } from '../services/api';

const Statistics = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const response = await getDashboardStatsApi();
      setStats(response.data);
    } catch (error) {
      console.error('Failed to load stats:', error);
    } finally {
      if (!silent) setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();

    // Live Real-Time Auto Sync (Polls database every 8s)
    const interval = setInterval(() => {
      fetchStats(true);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="spinner-center" style={{ minHeight: '60vh' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  const counts = stats?.counts || { total: 0, applied: 0, test: 0, interview: 0, selected: 0, rejected: 0 };
  const rates = stats?.rates || { interviewRate: 0, selectionRate: 0, rejectionRate: 0, applicationsThisMonth: 0 };
  const charts = stats?.charts || { statusData: [], applicationsOverTime: [], jobTypeData: [] };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Application Analytics & Statistics</h1>
          <p className="page-subtitle">Deep dive insights into your job search metrics and trends</p>
        </div>
      </div>

      {/* Analytics Cards */}
      <div className="stats-grid" style={{ marginBottom: '2rem' }}>
        <div className="card">
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Total Applications</span>
          <h2 style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--accent-blue)', marginTop: '0.2rem' }}>
            {counts.total}
          </h2>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>All time records</span>
        </div>

        <div className="card">
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Interview Rate</span>
          <h2 style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--accent-amber)', marginTop: '0.2rem' }}>
            {rates.interviewRate}%
          </h2>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Interviews ÷ Total</span>
        </div>

        <div className="card">
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Selection Rate</span>
          <h2 style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--accent-green)', marginTop: '0.2rem' }}>
            {rates.selectionRate}%
          </h2>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Selected ÷ Total</span>
        </div>

        <div className="card">
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Rejection Rate</span>
          <h2 style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--accent-red)', marginTop: '0.2rem' }}>
            {rates.rejectionRate}%
          </h2>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Rejected ÷ Total</span>
        </div>
      </div>

      {/* Recharts Section */}
      <div className="charts-grid" style={{ marginBottom: '2rem' }}>
        {/* Chart 1 */}
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1.25rem', color: 'var(--text-primary)' }}>
            Status Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={charts.statusData.filter(d => d.value > 0)}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={95}
                paddingAngle={4}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {charts.statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Chart 2 */}
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1.25rem', color: 'var(--text-primary)' }}>
            Applications Trend (Last 6 Months)
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={charts.applicationsOverTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} allowDecimals={false} />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} />
              <Line type="monotone" dataKey="applications" stroke="#3b82f6" strokeWidth={3} dot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 3 */}
      <div className="card">
        <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1.25rem', color: 'var(--text-primary)' }}>
          Job Type Analysis
        </h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={charts.jobTypeData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
            <YAxis stroke="#94a3b8" fontSize={12} allowDecimals={false} />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} />
            <Bar dataKey="count" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Statistics;
