import playmarket from "../assets/Google Play logo.png";
import apple from "../assets/Apple logo.png";
import logoOrder from '../assets/logo.png'
import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-left">
            <img src={logoOrder} alt="" className="logo" />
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

            <p className="company-info">
              Company # 490039-445, Registered with House of companies.
            </p>
          </div>

          <div className="footer-center">
            <h4>Get Exclusive Deals in your Inbox</h4>
            <div className="subscribe-box">
              <input type="email" placeholder="youremail@gmail.com" />
              <button>Subscribe</button>
            </div>
            <small>
              we won’t spam, read our <a href="#">email policy</a>
            </small>

            <div className="social-icons">
              <i className="fa-brands fa-facebook"></i>
              <i className="fa-brands fa-instagram"></i>
              <i className="fa-brands fa-tiktok"></i>
              <i className="fa-brands fa-snapchat"></i>
            </div>
          </div>

          <div className="footer-right">
            <div>
              <h4>Legal Pages</h4>
              <ul>
                <li>
                  <a href="#">Terms and conditions</a>
                </li>
                <li>
                  <a href="#">Privacy</a>
                </li>
                <li>
                  <a href="#">Cookies</a>
                </li>
                <li>
                  <a href="#">Modern Slavery Statement</a>
                </li>
              </ul>
            </div>

            <div>
              <h4>Important Links</h4>
              <ul>
                <li>
                  <a href="#">Get help</a>
                </li>
                <li>
                  <a href="#">Add your restaurant</a>
                </li>
                <li>
                  <a href="#">Sign up to deliver</a>
                </li>
                <li>
                  <a href="#">Create a business account</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <div className="reserved">
            <p>Order.uk Copyright 2024, All Rights Reserved.</p>
            <div className="bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms</a>
              <a href="#">Pricing</a>
              <a href="#">Do not sell or share my personal information</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
