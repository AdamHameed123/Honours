import React from 'react';
import './AboutUs.css';

const AboutUs = () => (
  <div 
    className="app__aboutus app__bg flex__center section__padding" 
    id="about"
    role="region"
    aria-labelledby="about-us-title" 
  >
    <div className="app__aboutus-overlay flex__center" aria-hidden="true"></div> 

    <div className="app__aboutus-content flex__center">
      <div className="app__aboutus-content_about">
        <h1 
          className="headtext__cormorant" 
          id="about-us-title" 
        >
          About Us
        </h1>
        <p className="p__opensans">
          We are a restaurant based in Glasgow offering the best food with the best ingredients.
        </p>
        <button 
          type="button" 
          className="custom__button" 
          aria-label="Learn more about us"
          onClick={() => window.scrollTo({ top: document.getElementById('contact').offsetTop, behavior: 'smooth' })}
        >
          Contact us for more info
        </button>
      </div>
    </div>
  </div>
);

export default AboutUs;
