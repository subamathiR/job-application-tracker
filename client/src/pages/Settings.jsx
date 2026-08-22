import React from 'react';
import { User, Mail, Shield, Activity } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Settings = () => {
  const { user } = useAuth();

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Account Settings</h1>
          <p className="page-subtitle">Manage your real-time user profile and account preferences</p>
        </div>
      </div>

      <div style={{ maxWidth: '600px' }}>
        {/* User Profile Info Card */}
        <div className="card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1.25rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <User size={20} color="var(--accent-blue)" />
            <span>Profile Details</span>
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" value={user?.name || ''} disabled className="form-input" style={{ opacity: 0.85 }} />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" value={user?.email || ''} disabled className="form-input" style={{ opacity: 0.85 }} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
              <div style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              </div>
              <div style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
