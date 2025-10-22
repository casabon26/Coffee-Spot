import React from 'react';

function Menu() {
  return (
    <section className="menu">
      <div className="container">
        <h2>Our Menu</h2>
        <div className="menu-category">
          <h3>Coffee</h3>
          <ul>
            <li className="menu-list">
              <img src="/images/espresso.jpeg" alt="Espresso" />
              <span className="menu-item-info">Espresso - $3.50</span>
            </li>
            <li className="menu-list">
              <img src="/images/latte.jpeg" alt="Latte" />
              <span className="menu-item-info">Latte - $4.50</span>
            </li>
          </ul>
        </div>
        <div className="menu-category">
          <h3>Pastries</h3>
          <ul>
            <li className="menu-list">
              <img src="/images/croissant.jpeg" alt="Croissant" />
              <span className="menu-item-info">Croissant - $2.50</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Menu;