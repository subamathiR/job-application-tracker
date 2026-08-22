import React from 'react';
import { Menu, PlusCircle, Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Header = ({ onToggleSidebar, onOpenAddModal }) => {
  const { user } = useAuth();

  return (
    <header style={{
      height: '64px',
      backgroundColor: 'var(--bg-card)',
      borderBottom: '1px solid var(--border-color)',
      padding: '0 1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 80
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button
          onClick={onToggleSidebar}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            padding: '0.4rem',
            borderRadius: 'var(--radius-sm)',
            display: 'flex',
            alignItems: 'center'
          }}
          className="mobile-menu-trigger"
        >
          <Menu size={22} />
        </button>

        <span style={{ fontSize: '1.05rem', fontWeight: '600', color: 'var(--text-primary)' }}>
          Welcome, {user?.name ? user.name.split(' ')[0] : 'Job Seeker'} 👋
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button
          onClick={onOpenAddModal}
          className="btn btn-primary btn-sm"
          style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
        >
          <PlusCircle size={16} />
          <span className="header-add-text">+ Add Job</span>
        </button>
      </div>

      <style>{`
        @media (min-width: 1024px) {
          .mobile-menu-trigger {
            display: none !important;
          }
        }
        @media (max-width: 480px) {
          .header-add-text {
            display: none;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
