import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <header className="hero">
        <h1>Welcome to Our Restaurant</h1>
        <p>Experience the finest dining in town</p>
      </header>
      
      <section className="features">
        <div className="feature">
          <h2>Our Menu</h2>
          <p>Explore our delicious dishes</p>
          <Link to="/menu" className="cta-button">View Menu</Link>
        </div>
        
        <div className="feature">
          <h2>Book a Table</h2>
          <p>Reserve your special evening</p>
          <Link to="/reservation" className="cta-button">Make Reservation</Link>
        </div>
        
        <div className="feature">
          <h2>Order Online</h2>
          <p>Enjoy our food at home</p>
          <Link to="/order" className="cta-button">Order Now</Link>
        </div>
      </section>
    </div>
  );
}

export default Home;