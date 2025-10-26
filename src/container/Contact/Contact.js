import React from 'react';
import './Contact.css';

const ContactUs = () => {
  return (
    <div className="contactus__container section__padding" id="contact" role="region" aria-labelledby="contactusHeading">
      <h1 id="contactusHeading" className="contactus__heading">Contact Us</h1>
      
      <p className="contactus__description" id="contactusDescription">
        Have a question or need extra assistance?
        Reach out to us below!
      </p>

      <form className="contactus__form" aria-describedby="contactusDescription" onSubmit={(e) => e.preventDefault()}>
        <input 
          type="text" 
          aria-label="Your Name"
          className="contactus__input" 
        />
        <input 
          type="email" 
          aria-label="Your Email Address"
          className="contactus__input" 
        />
        <textarea
          aria-label="Your Message"
          className="contactus__textarea" 
        ></textarea>
        <button 
          type="submit" 
          className="contactus__button"
          aria-label="Send your message"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactUs;
