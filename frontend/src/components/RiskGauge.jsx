import React from 'react';

const RiskGauge = ({ probability, riskLevel }) => {
  // Map risk level to colors
  const colors = {
    Low: '#1e8449', // Green
    Medium: '#d68910', // Orange
    High: '#c0392b', // Red
  };

  const color = colors[riskLevel] || colors.Low;
  
  // Calculate SVG arc
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (probability / 100) * circumference;

  return (
    <div className="d-flex flex-column align-items-center justify-content-center p-3">
      <div style={{ position: 'relative', width: '150px', height: '150px' }}>
        {/* Background circle */}
        <svg width="150" height="150" style={{ transform: 'rotate(-90deg)' }}>
          <circle
            cx="75"
            cy="75"
            r={radius}
            fill="none"
            stroke="#e9ecef"
            strokeWidth="12"
          />
          {/* Progress circle */}
          <circle
            cx="75"
            cy="75"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="12"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1s ease-out' }}
          />
        </svg>
        <div 
          style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <span style={{ fontSize: '24px', fontWeight: 'bold', color }}>
            {Math.round(probability)}%
          </span>
          <span className="text-muted small">Risk</span>
        </div>
      </div>
      <h4 className="mt-3 mb-0" style={{ color }}>{riskLevel} Risk</h4>
    </div>
  );
};

export default RiskGauge;
