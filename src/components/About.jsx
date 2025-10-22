import React from 'react';

function About() {
  return (
    <section className="about-container">
      <div className="container">
        <h2>About Us</h2>
        <div className="about-content">
          <div className="about-text">
            <p>At The Coffee Spot, we believe in creating a warm community hub where every cup tells a story. Our passion for coffee drives us to source the finest beans and craft each brew with care.</p>
            <p>Founded in 2020, our cozy spot has become a local favorite for those seeking comfort and quality.</p>
          </div>
          <div className="about-image">
            <img src="/images/beans.webp" alt="Coffee Shop" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;