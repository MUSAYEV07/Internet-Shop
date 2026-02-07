import React from "react";
import heroImg from "./hero.jpg";
import './hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-container">

          <div className="hero-content">
            <h1 className="hero-title">
              FIND CLOTHES <br />
              THAT MATCHES <br />
              YOUR STYLE
            </h1>

            <p className="hero-subtitle">
              Browse through our diverse range of meticulously crafted garments,
              designed to bring out your individuality and cater to your sense of style.
            </p>

            <button className="hero-btn">Shop Now</button>

            <div className="hero-stats">
              <div className="stat">
                <h2>200+</h2>
                <p>International Brands</p>
              </div>

              <div className="stat">
                <h2>2,000+</h2>
                <p>High-Quality Products</p>
              </div>

              <div className="stat">
                <h2>30,000+</h2>
                <p>Happy Customers</p>
              </div>
            </div>
          </div>

          <div className="hero-img">
            <img src={heroImg} alt="Fashion models" />
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;