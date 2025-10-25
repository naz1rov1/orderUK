import burger from '../assets/hamburgerfoot.png'

import React from 'react'

const Deals = () => {
  const categories = ["Vegan", "Sushi", "Pizza & Fast food", "Others"];

  const deals = [
    {
      id: 1,
      img: burger,
      discount: "-40%",
      type: "Restaurant",
      title: "Chef Burgers London",
    },
    {
      id: 2,
      img: burger,
      discount: "-20%",
      type: "Restaurant",
      title: "Grand Ai Cafe London",
    },
    {
      id: 3,
      img: burger,
      discount: "-17%",
      type: "Restaurant",
      title: "Butterbrot Café London",
    },
  ];

  return (
    <section className="deals-section">
      <div className="deals-header">
        <h2>
          Up to <span className="highlight">-40%</span> 🎉 Order.uk exclusive
          deals
        </h2>
        <div className="categories">
          {categories.map((cat, i) => (
            <button
              key={i}
              className={`category-btn ${
                cat === "Pizza & Fast food" ? "active" : ""
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="deals-grid">
        {deals.map((deal) => (
          <div key={deal.id} className="deal-card">
            <img src={deal.img} alt={deal.title} className="deal-img" />
            <div className="discount">{deal.discount}</div>
            <div className="deal-info">
              <p className="deal-type">{deal.type}</p>
              <h3 className="deal-title">{deal.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Deals