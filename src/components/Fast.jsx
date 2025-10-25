import girlImg from "../assets/Girl.png";
import girls from '../assets/women.png'
import React from "react";

const Fast = () => {
  return (
    <div className="container">
      <div className="fast">
        <div className="fast-left">
          <p className="fast-subtitle">
            Order Restaurant food, takeaway and groceries.
          </p>
          <h1 className="fast-title">
            Feast Your Senses, <br />
            <span>Fast and Fresh</span>
          </h1>

          <p className="fast-desc">Enter a postcode to see what we deliver</p>

          <div className="search-bar">
            <input
              type="text"
              placeholder="e.g. EC4R 3TE"
              className="search-input"
            />
            <button className="search-btn">Search</button>
          </div>
        </div>

        <div className="fast-right">
          <img src={girls} alt="" className="fast-image2"/>
          <img src={girlImg} alt="Pizza girl" className="fast-image" />

          <div className="order-box order1">
            <h4>Order</h4>
            <p>
              We’ve Received your order! <br />{" "}
              <span>Awaiting Restaurant acceptance</span>
            </p>
          </div>

          <div className="order-box order2">
            <h4>Order</h4>
            <p>
              Order Accepted! <br />{" "}
              <span>Your order will be delivered shortly</span>
            </p>
          </div>

          <div className="order-box order3">
            <h4>Order</h4>
            <p>
              Your rider’s nearby <br />{" "}
              <span>They’re almost there – get ready!</span>
            </p>
          </div>
          <div className="orange-background"></div>
        </div>
      </div>
    </div>
  );
};

export default Fast;
