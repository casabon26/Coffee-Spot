import React, { useState } from 'react';

function Reservation() {
  const [formData, setFormData] = useState({ resName: "", resDate: "", resTime: "", resGuests: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('http://localhost/coffee-api/connectdb.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ table: 'reservations', data: formData }),
      });
      const result = await response.json();
      if (result.success) {
        alert("Your table has been reserved. See you soon! 🍽️");
        setFormData({ resName: "", resDate: "", resTime: "", resGuests: "" });
      } else {
        alert(result.message || "Error reserving table");
      }
    } catch (error) {
      alert("Network error: " + error.message);
    }
    setLoading(false);
  };

  return (
    <main>
      <section className="container">
        <h2>Reserve a Table</h2>
        <form onSubmit={handleSubmit} className="contact-form">
          <label htmlFor="resName">Name:</label>
          <input
            type="text"
            id="resName"
            name="resName"
            value={formData.resName}
            onChange={handleChange}
            required
          />
          <label htmlFor="resDate">Date:</label>
          <input
            type="date"
            id="resDate"
            name="resDate"
            value={formData.resDate}
            onChange={handleChange}
            required
          />
          <label htmlFor="resTime">Time:</label>
          <input
            type="time"
            id="resTime"
            name="resTime"
            value={formData.resTime}
            onChange={handleChange}
            required
          />
          <label htmlFor="resGuests">Number of Guests:</label>
          <input
            type="number"
            id="resGuests"
            name="resGuests"
            value={formData.resGuests}
            onChange={handleChange}
            min="1"
            max="20"
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Booking...' : 'Book Now'}
          </button>
        </form>
      </section>
    </main>
  );
}

export default Reservation;