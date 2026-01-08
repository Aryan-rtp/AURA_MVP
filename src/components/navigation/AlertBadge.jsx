import React from 'react';

const AlertBadge = ({ count, isNew = false }) => {
  if (!count || count === 0) return null;

  return (
    <span 
      className={`alert-badge ${isNew ? 'new' : ''}`}
      role="status"
      aria-label={`${count} ${isNew ? 'new ' : ''}alert${count !== 1 ? 's' : ''}`}
    >
      {count > 99 ? '99+' : count}
    </span>
  );
};

export default AlertBadge;