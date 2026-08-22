import React from 'react';
import { Check, Circle, Dot } from 'lucide-react';

const StatusTimeline = ({ currentStatus }) => {
  const isRejected = currentStatus === 'Rejected';

  const steps = isRejected
    ? ['Applied', 'Test', 'Rejected']
    : ['Applied', 'Test', 'Interview', 'Selected'];

  const getStepState = (stepName) => {
    if (currentStatus === stepName) return 'current';

    const order = ['Applied', 'Test', 'Interview', 'Selected'];
    const currentIndex = order.indexOf(currentStatus);
    const stepIndex = order.indexOf(stepName);

    if (isRejected && stepName === 'Rejected') return 'current';
    if (currentIndex > stepIndex && !isRejected) return 'completed';
    if (isRejected && stepIndex < 2) return 'completed';

    return 'upcoming';
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      margin: '1.5rem 0',
      padding: '1.25rem 1.5rem',
      backgroundColor: 'rgba(15, 23, 42, 0.6)',
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--border-color)',
      overflowX: 'auto'
    }}>
      {steps.map((step, index) => {
        const state = getStepState(step);

        let icon;
        let color;
        let border;
        let bg;

        if (state === 'completed') {
          icon = <Check size={16} />;
          color = '#10b981';
          border = '#10b981';
          bg = 'rgba(16, 185, 129, 0.2)';
        } else if (state === 'current') {
          if (step === 'Rejected') {
            icon = <Dot size={20} />;
            color = '#ef4444';
            border = '#ef4444';
            bg = 'rgba(239, 68, 68, 0.2)';
          } else if (step === 'Selected') {
            icon = <Check size={16} />;
            color = '#10b981';
            border = '#10b981';
            bg = 'rgba(16, 185, 129, 0.2)';
          } else {
            icon = <Dot size={20} />;
            color = '#3b82f6';
            border = '#3b82f6';
            bg = 'rgba(59, 130, 246, 0.2)';
          }
        } else {
          icon = <Circle size={12} />;
          color = '#64748b';
          border = '#334155';
          bg = 'transparent';
        }

        return (
          <React.Fragment key={step}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.4rem',
              minWidth: '80px'
            }}>
              <div style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: bg,
                border: `2px solid ${border}`,
                color: color,
                fontWeight: 'bold',
                boxShadow: state === 'current' ? `0 0 12px ${color}` : 'none',
                transition: 'var(--transition)'
              }}>
                {icon}
              </div>
              <span style={{
                fontSize: '0.85rem',
                fontWeight: state === 'current' ? '600' : '400',
                color: state === 'current' ? 'var(--text-primary)' : 'var(--text-secondary)'
              }}>
                {step}
              </span>
            </div>

            {index < steps.length - 1 && (
              <div style={{
                flex: 1,
                height: '2px',
                backgroundColor: state === 'completed' ? '#10b981' : 'var(--border-color)',
                margin: '0 0.5rem',
                marginBottom: '1.2rem',
                minWidth: '30px'
              }} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default StatusTimeline;
