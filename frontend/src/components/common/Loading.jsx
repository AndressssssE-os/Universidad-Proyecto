import React from 'react';

const Loading = ({ message = "Cargando..." }) => {
  return (
    <div className="loading">
      <div className="spinner"></div>
      <div className="loading-text">{message}</div>
    </div>
  );
};

export default Loading;