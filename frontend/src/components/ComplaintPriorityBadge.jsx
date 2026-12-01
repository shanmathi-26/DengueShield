import React from 'react';

const ComplaintPriorityBadge = ({ priority }) => {
  let bgClass = 'bg-secondary';
  let icon = 'bi-info-circle';
  
  if (priority?.toLowerCase() === 'high' || priority?.toLowerCase() === 'critical') {
    bgClass = 'bg-danger';
    icon = 'bi-exclamation-triangle-fill';
  } else if (priority?.toLowerCase() === 'medium') {
    bgClass = 'bg-warning text-dark';
    icon = 'bi-exclamation-circle';
  } else if (priority?.toLowerCase() === 'low') {
    bgClass = 'bg-success';
    icon = 'bi-check-circle';
  }

  return (
    <span className={`badge ${bgClass} px-2 py-1`}>
      <i className={`bi ${icon} me-1`}></i>
      {priority} Priority
      <i className="bi bi-robot ms-2 opacity-75" title="Assigned by AI"></i>
    </span>
  );
};

export default ComplaintPriorityBadge;
