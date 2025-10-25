import forwardbtn from '../assets/Forward.png'
import shopping from '../assets/Shopping.png'
import React from "react";

const Header = ({ menuItems }) => {
  return (
    <div className="container">
      <div className="top-bar">
        <p>
          Get 5% Off your first order,{" "}
          <span className="promo">Promo: ORDER5</span>
        </p>
        <div className="location">
          Regent Street, A4, A4201, London <a href="#">Change Location</a>
        </div>
        <div className="cart">
          <img className='shopbtn' src={shopping} alt="" />
          <span>23 Items</span>
          <span>GBP 79.89</span>
          <img className='shopbtn' src={forwardbtn} alt="" />
        </div>
      </div>

      <div className="nav-bar">
        <div className="logo">
          <span className="logo-main">Order</span>
          <span className="logo-uk">.UK</span>
        </div>

        <div className="menu">
          {menuItems.map((item, index) => (
            <button key={index} className="menu-btn">
              {item}
            </button>
          ))}
        </div>

        <button className="login-btn">Login/Signup</button>
      </div>
    </div>
  );
};

export default Header;
