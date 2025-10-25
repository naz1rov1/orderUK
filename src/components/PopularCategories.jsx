import burgers from '../assets/burgerfree.png'
import salad from "../assets/salads.png";
import pasta from "../assets/pasta.png";
import breakfast from "../assets/breakfast.png";
import soup from '../assets/soup.png';
import pizza from '../assets/pizza.png'



import React from 'react'

const PopularCategories = () => {
  const categories = [
    { id: 1, img: burgers, name: "Burgers & Fast food", count: 21 },
    { id: 2, img: salad, name: "Salads", count: 32 },
    { id: 3, img: pasta, name: "Pasta & Casuals", count: 4 },
    { id: 4, img: pizza, name: "Pizza", count: 32 },
    { id: 5, img: breakfast, name: "Breakfast", count: 4 },
    { id: 6, img: soup, name: "Soups", count: 32 },
  ];

  return (
    <section className="popular-categories">
      <h2 className="popular-title">
        Order.uk Popular Categories 
      </h2>

      <div className="popular-grid">
        {categories.map((cat) => (
          <div key={cat.id} className="popular-card">
            <img src={cat.img} alt={cat.name} className="popular-img" />
            <div className="popular-info">
              <h3 className="popular-name">{cat.name}</h3>
              <p className="popular-count">{cat.count} Restaurants</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};


export default PopularCategories