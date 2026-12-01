import React, { useState, useEffect, useRef } from 'react';

export default function SearchFilter({ search, onSearchChange, filters = [] }) {
  const [showFilters, setShowFilters] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setShowFilters(false);
      }
    };

    if (showFilters) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [showFilters]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearchChange(search);
  };

  return (
    <div className="mb-4" ref={containerRef}>
      <form onSubmit={handleSubmit} className="d-flex gap-2 mb-2">
        <div className="flex-grow-1 position-relative d-flex align-items-center">
          <input
            className="form-control rounded-pill shadow-sm border-0 w-100"
            style={{ height: '45px', paddingLeft: '20px', paddingRight: '48px', backgroundColor: 'var(--theme-surface)' }}
            placeholder="Search..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <button 
            type="submit" 
            className="btn btn-link position-absolute text-muted p-0 border-0 d-flex align-items-center justify-content-center" 
            style={{ right: '18px', zIndex: 5, width: '32px', height: '32px', textDecoration: 'none' }}
            title="Search"
          >
            <i className="bi bi-search"></i>
          </button>
        </div>
        {filters.length > 0 && (
          <button 
            type="button"
            className={`btn rounded-pill px-4 shadow-sm fw-semibold d-flex align-items-center gap-2 ${showFilters ? 'btn-primary' : 'btn-light border-0'}`} 
            style={{ height: '45px' }}
            onClick={() => setShowFilters(!showFilters)}
          >
            <i className="bi bi-funnel-fill"></i>
            <span className="d-none d-md-inline">Filter</span>
          </button>
        )}
      </form>

      {showFilters && filters.length > 0 && (
        <div className="card border-0 shadow-sm rounded-4 p-2 px-3 animate__animated animate__fadeInDown animate__faster glass-card mt-2">
          <div className="row g-2">
            {filters.map((f) => (
              <div className="col-12 col-sm-6 col-md-3" key={f.label}>
                <label className="form-label fw-bold mb-1 text-uppercase" style={{ color: 'var(--theme-text-secondary)', letterSpacing: '0.5px', fontSize: '0.65rem' }}>{f.label}</label>
                <select 
                  className="form-select form-select-sm compact-select shadow-sm" 
                  style={{ 
                    backgroundColor: 'var(--theme-surface-solid)', 
                    color: 'var(--theme-text-primary)'
                  }} 
                  value={f.value} 
                  onChange={(e) => f.onChange(e.target.value)}
                >
                  <option value="" style={{ backgroundColor: 'var(--theme-surface-solid)', color: 'var(--theme-text-primary)' }}>ALL {f.label.toUpperCase()}</option>
                  {f.options.map((o) => (
                    <option key={o} value={o} style={{ backgroundColor: 'var(--theme-surface-solid)', color: 'var(--theme-text-primary)' }}>{o.replace('_', ' ').toUpperCase()}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
