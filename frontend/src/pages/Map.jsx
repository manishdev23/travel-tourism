
import React from 'react';
import { Link } from 'react-router-dom';

function Map() {
  return (
    <div style={{ padding: '30px', textAlign: 'center' }}>
      <h1>Travel & Tourism Map</h1>
      <p>Explore tourist destinations on the map.</p>

      <iframe
        title="Travel destinations map"
        src="https://www.google.com/maps?q=Karnataka,India&output=embed"
        width="100%"
        height="500"
        style={{ border: 0, borderRadius: '12px' }}
        allowFullScreen
        loading="lazy"
      />

      <p>
        <Link to="/dashboard">Back to Dashboard</Link>
      </p>
    </div>
  );
}

export default Map;
