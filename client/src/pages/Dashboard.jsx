import React, { useState, useEffect } from 'react';
import { useOutletContext, Link } from 'react-router-dom';
import {
  Briefcase,
  Send,
  FileCheck,
  Calendar,
  CheckCircle,
  XCircle,
  TrendingUp,
  Percent,
  Clock,
  ExternalLink,
  PlusCircle
} from 'lucide-react';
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
import { getDashboardStatsApi, getRecentApplicationsApi, getInterviewsApi } from '../services/api';
import StatusBadge from '../components/StatusBadge';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { refreshTrigger, triggerRefresh, openAddModal } = useOutletContext();
  const { showToast } = useAuth();

  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [interviews, setInterviews] = useState({ todaysInterviews: [], upcomingInterviews: [] });
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const [statsRes, recentRes, interviewsRes] = await Promise.all([
        getDashboardStatsApi(),
        getRecentApplicationsApi(),
        getInterviewsApi()
      ]);
      setStats(statsRes.data);
      setRecent(recentRes.data);
      setInterviews(interviewsRes.data);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      if (!silent) setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();

    // Live Real-Time Auto Sync (Polls database every 8s)
    const interval = setInterval(() => {
      fetchDashboardData(true);
    }, 8000);

    return () => clearInterval(interval);
  }, [refreshTrigger]);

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

  const summaryCards = [
    { title: 'Total Applications', value: counts.total, icon: Briefcase, color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.15)' },
    { title: 'Applied', value: counts.applied, icon: Send, color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.15)' },
    { title: 'Tests', value: counts.test, icon: FileCheck, color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.15)' },
    { title: 'Interviews', value: counts.interview, icon: Calendar, color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.15)' },
    { title: 'Selected', value: counts.selected, icon: CheckCircle, color: '#10b981', bg: 'rgba(16, 185, 129, 0.15)' },
    { title: 'Rejected', value: counts.rejected, icon: XCircle, color: '#ef4444', bg: 'rgba(239, 68, 68, 0.15)' }
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard Overview</h1>
          <p className="page-subtitle">Real-time tracking of your job applications and interview schedules</p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={openAddModal} className="btn btn-primary btn-sm">
            <PlusCircle size={16} />
            <span>Add Application</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="stats-grid">
        {summaryCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div key={idx} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: card.bg,
                color: card.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Icon size={24} />
              </div>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: '500' }}>
                  {card.title}
                </span>
                <h3 style={{ fontSize: '1.6rem', fontWeight: '700', color: 'var(--text-primary)', lineHeight: 1.2 }}>
                  {card.value}
                </h3>
              </div>
            </div>
          );
        })}
      </div>

      {/* Conversion Rate Statistics Bar */}
      <div className="card" style={{ marginBottom: '2rem', padding: '1.25rem 1.5rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem', color: 'var(--text-primary)' }}>
          Performance Metrics & Statistics
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', fontSize: '0.825rem' }}>
              <TrendingUp size={14} color="#f59e0b" />
              <span>Interview Rate</span>
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: '700', color: '#f59e0b', marginTop: '0.2rem' }}>
              {rates.interviewRate}%
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', fontSize: '0.825rem' }}>
              <Percent size={14} color="#10b981" />
              <span>Selection Rate</span>
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: '700', color: '#10b981', marginTop: '0.2rem' }}>
              {rates.selectionRate}%
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', fontSize: '0.825rem' }}>
              <XCircle size={14} color="#ef4444" />
              <span>Rejection Rate</span>
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: '700', color: '#ef4444', marginTop: '0.2rem' }}>
              {rates.rejectionRate}%
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', fontSize: '0.825rem' }}>
              <Clock size={14} color="#3b82f6" />
              <span>Applied This Month</span>
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: '700', color: '#3b82f6', marginTop: '0.2rem' }}>
              {rates.applicationsThisMonth}
            </div>
          </div>
        </div>
      </div>

      {/* Interviews Reminder Section */}
      <div style={{ marginBottom: '2rem' }}>
        {interviews.todaysInterviews.length > 0 && (
          <div style={{
            backgroundColor: 'rgba(245, 158, 11, 0.15)',
            border: '1px solid #f59e0b',
            borderRadius: 'var(--radius-md)',
            padding: '1.25rem 1.5rem',
            marginBottom: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: '#f59e0b',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold'
              }}>
                🔔
              </div>
              <div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: '700', color: '#f59e0b' }}>
                  Interview Today! ({interviews.todaysInterviews.length})
                </h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginTop: '0.15rem' }}>
                  {interviews.todaysInterviews.map(i => `${i.companyName} (${i.jobRole}) at ${i.formattedTime}`).join(' • ')}
                </p>
              </div>
            </div>
            <Link to="/interviews" className="btn btn-sm" style={{ backgroundColor: '#f59e0b', color: '#000', fontWeight: '600' }}>
              View Details
            </Link>
          </div>
        )}

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Calendar size={20} color="var(--accent-amber)" />
              <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                Upcoming Interviews
              </h3>
            </div>
            <Link to="/interviews" style={{ fontSize: '0.85rem', fontWeight: '500' }}>
              View All →
            </Link>
          </div>

          {interviews.upcomingInterviews.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--text-muted)' }}>
              No upcoming interviews. Keep applying!
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
              {interviews.upcomingInterviews.slice(0, 3).map((item) => (
                <div key={item._id} style={{
                  backgroundColor: 'rgba(15, 23, 42, 0.6)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '1rem 1.25rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                      {item.companyName}
                    </h4>
                    <span style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
                      {item.jobRole}
                    </span>
                    <div style={{ fontSize: '0.775rem', color: 'var(--accent-amber)', marginTop: '0.35rem' }}>
                      {item.formattedDate} ({item.formattedTime})
                    </div>
                  </div>

                  <div style={{
                    backgroundColor: 'rgba(245, 158, 11, 0.15)',
                    color: 'var(--accent-amber)',
                    border: '1px solid rgba(245, 158, 11, 0.3)',
                    padding: '0.4rem 0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.8rem',
                    fontWeight: '700',
                    textAlign: 'center'
                  }}>
                    {item.daysRemaining} {item.daysRemaining === 1 ? 'day' : 'days'} left
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 3 Recharts Visualizations */}
      <div className="charts-grid">
        {/* Chart 1: Applications by Status */}
        <div className="card">
          <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem', color: 'var(--text-primary)' }}>
            Applications by Status
          </h3>
          {counts.total === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
              No status data available
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={charts.statusData.filter(d => d.value > 0)}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={5}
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
          )}
        </div>

        {/* Chart 2: Applications Over Time */}
        <div className="card">
          <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem', color: 'var(--text-primary)' }}>
            Applications Over Time
          </h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={charts.applicationsOverTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} allowDecimals={false} />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }} />
              <Line type="monotone" dataKey="applications" stroke="#3b82f6" strokeWidth={3} dot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Chart 3: Job Type Breakdown */}
        <div className="card">
          <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem', color: 'var(--text-primary)' }}>
            Applications by Job Type
          </h3>
          <ResponsiveContainer width="100%" height={260}>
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

      {/* Recent Applications Table */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-primary)' }}>
            Recent Applications
          </h3>
          <Link to="/applications" style={{ fontSize: '0.85rem', fontWeight: '500' }}>
            View All Applications →
          </Link>
        </div>

        {recent.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
            <p style={{ fontSize: '1.05rem', marginBottom: '1rem' }}>No applications yet.</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
              <button onClick={openAddModal} className="btn btn-primary btn-sm">
                + Add Your First Application
              </button>
            </div>
          </div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Job Role</th>
                  <th>Status</th>
                  <th>Applied Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((app) => (
                  <tr key={app._id}>
                    <td>
                      <span style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{app.companyName}</span>
                    </td>
                    <td>{app.jobRole}</td>
                    <td>
                      <StatusBadge status={app.status} />
                    </td>
                    <td>
                      {new Date(app.applicationDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </td>
                    <td>
                      <Link to={`/applications/${app._id}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.85rem' }}>
                        <span>Details</span>
                        <ExternalLink size={14} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
