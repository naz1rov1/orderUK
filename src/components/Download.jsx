import shef from "../assets/shef.png";
import friends from '../assets/friends.png'
import playmarket from '../assets/Google Play logo.png'
import apple from '../assets/Apple logo.png'
import React from "react";

const Download = () => {
  return (
    <div className="container">
      <div className="personalised">
        <img src={friends} alt="" className="friendsimg" />
        <div className="ordering2">
          <h2>Ordering is more</h2>
          <div className="ordering-in">
            <a href="">Personalised </a>
            <p> & Instant</p>
          </div>
          <b>Download the Order.uk app for faster ordering</b>
          <div className="load-all">
            <div className="load">
              <img src={apple} alt="" />
              <div className="load-in">
                <p>Download on the </p>
                <p>App Store</p>
              </div>
            </div>
            <div className="load">
              <img src={playmarket} alt="" />
              <div>
                <p>Get it on</p>
                <p>Google play </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="cards">
        <div className="card partner">
          <img src={shef} alt="Partner with us" className="card-img" />
          <div className="card-content">
            <p className="card-subtitle">Signup as a business</p>
            <h3 className="card-title">Partner with us</h3>
            <button className="card-btn">Get Started</button>
          </div>
        </div>

        <div className="card ride">
          <img src={shef} alt="Ride with us" className="card-img" />
          <div className="card-content">
            <p className="card-subtitle">Signup as a rider</p>
            <h3 className="card-title">Ride with us</h3>
            <button className="card-btn">Get Started</button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Download;
