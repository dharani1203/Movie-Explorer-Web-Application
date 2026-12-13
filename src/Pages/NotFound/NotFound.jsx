import React from 'react';
import { useNavigate } from 'react-router-dom';
import './index.scss';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <h1 className="error-code">404</h1>
        <h2 className="error-message">Oops! Page Not Found</h2>
        <p className="error-description">
          The movie or page you are looking for doesn't exist, has been removed, or the URL is incorrect.
        </p>
        <button className="home-btn" onClick={() => navigate('/home')}>
          Go Back Home
        </button>
      </div>
    </div>
  );
};

export default NotFound;