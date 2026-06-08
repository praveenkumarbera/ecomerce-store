import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => (
  <div style={{ textAlign: 'center', padding: '120px 24px' }}>
    <div style={{ fontSize: '5rem', marginBottom: '20px' }}>🔍</div>
    <h1 style={{ fontSize: '2.5rem', marginBottom: '12px' }}>404 — Page Not Found</h1>
    <p style={{ color: 'var(--gray-600)', marginBottom: '32px', fontSize: '1.1rem' }}>
      The page you're looking for doesn't exist.
    </p>
    <Link to="/" className="btn btn-primary">Back to Home</Link>
  </div>
);

export default NotFoundPage;
