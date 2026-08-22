import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, ExternalLink, AlertCircle, PlusCircle } from 'lucide-react';
import { getInterviewsApi } from '../services/api';
import StatusBadge from '../components/StatusBadge';

const Interviews = () => {
  const [interviewsData, setInterviewsData] = useState({ todaysInterviews: [], upcomingInterviews: [] });
  const [loading, setLoading] = useState(true);

  const fetchInterviews = async (silent = false) => {
    if (!silent) setLoading(true);
    try {
      const response = await getInterviewsApi();
      setInterviewsData(response.data);
    } catch (error) {
      console.error('Error fetching interviews:', error);
    } finally {
      if (!silent) setLoading(false);
    }
  };

  useEffect(() => {
    fetchInterviews();

    // Live Real-Time Auto Sync (Polls database every 8s)
    const interval = setInterval(() => {
      fetchInterviews(true);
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

  const { todaysInterviews, upcomingInterviews } = interviewsData;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Interview Schedule & Reminders</h1>
          <p className="page-subtitle">Keep track of your scheduled technical tests and interviews</p>
        </div>
      </div>

      {/* Today's Interviews Section */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--accent-amber)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <AlertCircle size={22} />
          <span>Today's Interviews ({todaysInterviews.length})</span>
        </h2>

        {todaysInterviews.length === 0 ? (
          <div className="card" style={{ padding: '1.5rem', color: 'var(--text-muted)' }}>
            No interviews scheduled for today.
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
            {todaysInterviews.map((item) => (
              <div
                key={item._id}
                className="card"
                style={{
                  borderColor: '#f59e0b',
                  backgroundColor: 'rgba(245, 158, 11, 0.08)',
                  boxShadow: '0 0 15px rgba(245, 158, 11, 0.2)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                      {item.companyName}
                    </h3>
                    <div style={{ fontSize: '0.9rem', color: 'var(--accent-blue)', fontWeight: '600' }}>
                      {item.jobRole}
                    </div>
                  </div>
                  <StatusBadge status={item.status} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#f59e0b', fontWeight: '600' }}>
                    <Clock size={16} />
                    <span>Time: {item.formattedTime} (TODAY)</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <MapPin size={16} />
                    <span>{item.location || 'Remote'}</span>
                  </div>
                </div>

                <Link to={`/applications/${item._id}`} className="btn btn-primary btn-sm" style={{ width: '100%', justifyContent: 'center' }}>
                  View Prep & Details
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Upcoming Interviews Section */}
      <div>
        <h2 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Calendar size={22} color="var(--accent-blue)" />
          <span>Upcoming Interviews ({upcomingInterviews.length})</span>
        </h2>

        {upcomingInterviews.length === 0 ? (
          <div className="card" style={{ padding: '3rem 1rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            <p style={{ fontSize: '1.05rem', marginBottom: '1rem' }}>No upcoming interviews scheduled.</p>
            <Link to="/applications" className="btn btn-primary btn-sm">
              Explore Applications
            </Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
            {upcomingInterviews.map((item) => (
              <div key={item._id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                      {item.companyName}
                    </h3>
                    <div style={{ fontSize: '0.9rem', color: 'var(--accent-blue)', fontWeight: '600' }}>
                      {item.jobRole}
                    </div>
                  </div>
                  <div style={{
                    backgroundColor: 'rgba(245, 158, 11, 0.15)',
                    color: 'var(--accent-amber)',
                    border: '1px solid rgba(245, 158, 11, 0.3)',
                    padding: '0.35rem 0.65rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.8rem',
                    fontWeight: '700'
                  }}>
                    {item.daysRemaining} {item.daysRemaining === 1 ? 'day' : 'days'} left
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Calendar size={16} color="var(--accent-blue)" />
                    <span>{item.formattedDate} at {item.formattedTime}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <MapPin size={16} />
                    <span>{item.location || 'Remote'}</span>
                  </div>
                </div>

                <Link to={`/applications/${item._id}`} className="btn btn-secondary btn-sm" style={{ width: '100%', justifyContent: 'center' }}>
                  <span>View Details</span>
                  <ExternalLink size={14} />
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Interviews;
