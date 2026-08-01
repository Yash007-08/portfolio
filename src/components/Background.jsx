import React from 'react';
import './Background.css';

export const Background = () => {
  return (
    <div className="animated-bg">
      <div className="gradient-blob blob-1"></div>
      <div className="gradient-blob blob-2"></div>
      <div className="gradient-blob blob-3"></div>
      <div className="bg-noise"></div>
    </div>
  );
};
