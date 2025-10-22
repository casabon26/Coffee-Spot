import React from 'react';

function Hero() {
  return (
    <section className="hero">
      <video autoPlay muted loop>
        <source src="/images/coffebg.mp4" type="video/mp4" />
      </video>
      <div className="container">
        <h2>Welcome to Our Coffee Spot</h2>
        <p>Sip, relax, and enjoy the warmth of our coffee spot.</p>
        <a href="#menu" className="btn-primary">Explore Menu</a>
      </div>
    </section>
  );
}

export default Hero;