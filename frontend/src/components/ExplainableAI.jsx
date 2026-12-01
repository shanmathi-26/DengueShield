import React from 'react';

const ExplainableAI = ({ explanation }) => {
  if (!explanation || explanation.length === 0) return null;

  return (
    <div className="mt-4">
      <h6 className="text-muted mb-3">AI Prediction Factors (Explainability)</h6>
      {explanation.map((item, index) => (
        <div key={index} className="mb-2">
          <div className="d-flex justify-content-between mb-1">
            <span className="small fw-semibold">{item.feature}</span>
            <span className="small text-muted">{item.importance}%</span>
          </div>
          <div className="progress" style={{ height: '8px' }}>
            <div 
              className="progress-bar bg-info" 
              role="progressbar" 
              style={{ width: `${item.importance}%` }}
              aria-valuenow={item.importance} 
              aria-valuemin="0" 
              aria-valuemax="100"
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ExplainableAI;
