import React from 'react';

export default function Stats({ stats }) {
  return (
    <section id="stats" className="editorial-stats-row">
      <div className="container">
        <div className="row g-4 justify-content-center">
          {stats.map((item, idx) => (
            <div key={item.id} className={`col-6 col-md-3 reveal-fade-up delay-${(idx % 4) + 1}`}>
              <div className="stat-circle-item">
                <div className="stat-circle-icon">
                  <i className={`bi ${item.icon || 'bi-stars'}`}></i>
                </div>
                <div className="stat-circle-value">{item.value}</div>
                <div className="stat-circle-label">{item.label}</div>
                <p className="stat-circle-sublabel">{item.sublabel}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
