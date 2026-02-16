import React from "react";
import "./Card.css";
import sumka from './images/sumka.webp'
import krs from './images/krasovka.jpeg'
import watch from './images/soat.jpeg'
import kurtka from './images/kurtka.jpeg'
function Cards() {
  return (
    <section id="card">
      <div className="container">
        <h1 className="card-title">MEN'S COLLECTION</h1>
        <div className="cards-card">

          {/* Karta 1 */}
          <div className="card-item">
            <div className="card-image">
              <img 
                src={kurtka}
                alt="Leather Jacket" 
              />
            </div>
            <p className="card-desc">Men's premium leather jacket, stylish and warm.</p>
            <div className="card-price">
              <span className="old-price">$150.00</span>
              <span className="new-price">$120.00</span>
              <span className="discount">-20%</span>
            </div>
          </div>

          {/* Karta 2 */}
          <div className="card-item">
            <div className="card-image">
              <img 
                src={krs}
                alt="Sneakers" 
              />
            </div>
            <p className="card-desc">Comfortable sneakers for everyday wear.</p>
            <div className="card-price">
              <span className="old-price">$90.00</span>
              <span className="new-price">$72.00</span>
              <span className="discount">-20%</span>
            </div>
          </div>

          {/* Karta 3 */}
          <div className="card-item">
            <div className="card-image">
              <img 
                src={watch}
                alt="Watch" 
              />
            </div>
            <p className="card-desc">Luxury analog watch with leather strap.</p>
            <div className="card-price">
              <span className="old-price">$250.00</span>
              <span className="new-price">$200.00</span>
              <span className="discount">-20%</span>
            </div>
          </div>

          {/* Karta 4 */}
          <div className="card-item">
            <div className="card-image">
              <img 
                src={sumka}
                alt="Backpack" 
              />
            </div>
            <p className="card-desc">Stylish backpack for travel and daily use.</p>
            <div className="card-price">
              <span className="old-price">$80.00</span>
              <span className="new-price">$64.00</span>
              <span className="discount">-20%</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Cards;