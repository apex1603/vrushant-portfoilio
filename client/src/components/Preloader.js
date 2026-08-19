import React from 'react';
import './Preloader.css';

const Preloader = () => (
  <div className="preloader">
    <div className="preloader__inner">
      <div className="preloader__ring">
        <div></div><div></div><div></div><div></div>
      </div>
      <p className="preloader__text">Loading</p>
    </div>
  </div>
);

export default Preloader;
