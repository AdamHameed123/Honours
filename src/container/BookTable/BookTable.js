import React, { useState } from 'react';
import './BookTable.css';

const BookTable = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form data submitted:', formData);
  };

  return (
    <div id="booktable" className="app__booktable section__padding">
      <h1 className="headtext__cormorant">Book a Table</h1>
      <form
        className="app__booktable-form"
        onSubmit={handleSubmit}
        aria-label="Restaurant booking form"
      >
        <div className="app__booktable-form_group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            aria-required="true"
            aria-label="Full name"
          />
        </div>

        <div className="app__booktable-form_group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            aria-required="true"
            aria-label="Email address"
          />
        </div>

        <div className="app__booktable-form_group">
          <label htmlFor="date">Date</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            aria-required="true"
            aria-label="Booking date"
          />
        </div>

        <div className="app__booktable-form_group">
          <label htmlFor="time">Time</label>
          <input
            type="time"
            id="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
            aria-required="true"
            aria-label="Booking time"
          />
        </div>

        <div className="app__booktable-form_group">
          <label htmlFor="guests">Number of Guests</label>
          <input
            type="number"
            id="guests"
            name="guests"
            value={formData.guests}
            onChange={handleChange}
            required
            aria-required="true"
            aria-label="Number of guests"
            min="1"
            max="20"
          />
        </div>

        <button
          type="submit"
          className="custom__button"
          aria-label="Submit table booking"
        >
          Book Now
        </button>
      </form>
    </div>
  );
};

export default BookTable;
