import React from 'react';

export default function Loader({ text = 'Loading...' }) {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5">
      <div className="spinner-border text-success" role="status" />
      <p className="mt-2 text-muted">{text}</p>
    </div>
  );
}
