import React from 'react';

function Team() {
  return (
    <section className="team-section">
      <div className="container">
        <h3>Our Team</h3>
        <div className="team-members">
          <div className="team-member">
            <img src="/images/team1.jpg" alt="Jane Doe" />
            <h4>Jane Doe</h4>
            <p>Head Barista</p>
          </div>
          <div className="team-member">
            <img src="/images/team2.jpg" alt="John Smith" />
            <h4>John Smith</h4>
            <p>Pastry Chef</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Team;