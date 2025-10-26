import React from 'react';
import './SpecialMenu.css';
import tomatoSoup from '../../assets/tomato_soup.jpg';
import caesarSalad from '../../assets/caesar_salad.jpg';
import grilledChicken from '../../assets/chicken.jpg';
import beefSteak from '../../assets/beef_steak.jpg';
import chocolateCake from '../../assets/chocolate_cake.jpg';
import iceCream from '../../assets/ice_cream.jpg';


const SpecialMenu = () => {
  const starters = [
    { name: 'Tomato Soup', price: '£5.99', image: tomatoSoup },
    { name: 'Caesar Salad', price: '£7.99', image: caesarSalad },
  ];

  const mains = [
    { name: 'Grilled Chicken', price: '£12.99', image: grilledChicken },
    { name: 'Beef Steak', price: '£18.99', image: beefSteak },
  ];

  const desserts = [
    { name: 'Chocolate Cake', price: '£6.99', image: chocolateCake },
    { name: 'Ice Cream', price: '£4.99', image: iceCream },
  ];

  const renderMenuItems = (items, sectionId) =>
    items.map((item, index) => (
      <div
        key={index}
        className="menu__item"
        role="listitem"
        aria-labelledby={`item-${sectionId}-${index}`}
      >
        <div className="menu__item-details">
          <img src={item.image} alt={item.name} className="menu__item-image" />
          <div className="menu__item-text">
            <p id={`item-${sectionId}-${index}`} className="menu__item-name">{item.name}</p>
            <p className="menu__item-price" aria-label={`Price ${item.price}`}>{item.price}</p>
          </div>
        </div>
      </div>
    ));

  return (
    <div
      id="menu"
      className="app__specialmenu section__padding"
      role="region"
      aria-labelledby="specialMenuHeading"
    >
      <h1 id="specialMenuHeading" className="headtext__cormorant">Our Special Menu</h1>
      <div className="app__specialmenu-content">
        <div className="menu__section" role="region" aria-labelledby="startersSection">
          <h2 id="startersSection" className="menu__section-title">Starters</h2>
          <div role="list" aria-label="List of starter dishes">
            {renderMenuItems(starters, 'starter')}
          </div>
        </div>

        <div className="menu__section" role="region" aria-labelledby="mainsSection">
          <h2 id="mainsSection" className="menu__section-title">Main Courses</h2>
          <div role="list" aria-label="List of main course dishes">
            {renderMenuItems(mains, 'main')}
          </div>
        </div>

        <div className="menu__section" role="region" aria-labelledby="dessertsSection">
          <h2 id="dessertsSection" className="menu__section-title">Desserts</h2>
          <div role="list" aria-label="List of dessert dishes">
            {renderMenuItems(desserts, 'dessert')}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialMenu;

