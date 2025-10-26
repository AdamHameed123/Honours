import React from 'react';
import SubHeading from '../../components/SubHeading/SubHeading';
import images from '../../constants/images'; 
import './Header.css';

const Header = () => (
  <header
    className="app__header app__wrapper section__padding"
    id="home"
    role="banner"
    aria-labelledby="header-title"
  >
    <div className="app__wrapper_info">
      <SubHeading title="Chase the new flavour" />
      <h1 id="header-title" className="app__header-h1">The Key To Fine Dining</h1>
      <p className="p__opensans" style={{ margin: '2rem 0' }}>
        Food has never been so good
      </p>
      <button
        type="button"
        className="custom__button"
        aria-label="Explore the food menu"
        onClick={() => window.scrollTo({ top: document.getElementById('menu').offsetTop, behavior: 'smooth' })}
      >
        Explore Menu
      </button>
    </div>

    <div className="app__wrapper_img">
      <img
        src={images.welcome}
        alt="food at the restaurant"
        role="img"
      />
    </div>
  </header>
);

export default Header;
