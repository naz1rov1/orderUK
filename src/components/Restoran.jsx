import kfc from '../assets/kfc.png'
import mcDonals from '../assets/mcDonals.png'
import texas from '../assets/texas.png'
import burgerking from '../assets/burgerking.png'
import papajohns from '../assets/papajohns.png'
import shaurma from '../assets/shaurma.png'
import React from 'react'

const Restoran = () => {
  const restaurants = [
    { id: 1, img: mcDonals, name: "McDonald’s London" },
    { id: 2, img: papajohns, name: "Papa Johns" },
    { id: 3, img: kfc, name: "KFC West London" },
    { id: 4, img: texas, name: "Texas Chicken" },
    { id: 5, img: burgerking, name: "Burger King" },
    { id: 6, img: shaurma, name: "Shaurma 1" },
  ];

  return (
    <section className="restoran-section">
      <h2 className="restoran-title">Popular Restaurants</h2>
      <div className="restoran-grid">
        {restaurants.map((r) => (
          <div key={r.id} className="restoran-card">
            <div className="restoran-image">
              <img src={r.img} alt={r.name} />
            </div>
            <div className="restoran-name">{r.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Restoran