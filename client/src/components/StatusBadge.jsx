import React from 'react';

const StatusBadge = ({ status }) => {
  const getBadgeClass = (statusStr) => {
    switch (statusStr?.toLowerCase()) {
      case 'applied':
        return 'badge-applied';
      case 'test':
        return 'badge-test';
      case 'interview':
        return 'badge-interview';
      case 'selected':
        return 'badge-selected';
      case 'rejected':
        return 'badge-rejected';
      default:
        return 'badge-applied';
    }
  };

  return (
    <span className={`badge ${getBadgeClass(status)}`}>
      <span style={{
        display: 'inline-block',
        width: '6px',
        height: '6px',
        borderRadius: '50%',
        backgroundColor: 'currentColor'
      }}></span>
      {status || 'Applied'}
    </span>
  );
};

export default StatusBadge;
