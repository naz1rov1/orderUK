import React from "react";
import telephone from '../assets/telephone.png'
import cola from '../assets/cola.png'
import alarm from '../assets/alarm.png'

const AboutUs = () => {
  return (
    <div className="container">
      <div className="aboutus">
        <h2 className="aboutus-title">Know more about us!</h2>

        <div className="aboutus-container">
          <div className="aboutus-questions">
            <button className="question active">How does Order.UK work?</button>
            <button className="question">
              What payment methods are accepted?
            </button>
            <button className="question">
              Can I track my order in real-time?
            </button>
            <button className="question">
              Are there any special discounts or promotions available?
            </button>
            <button className="question">
              Is Order.UK available in my area?
            </button>
          </div>

          <div className="aboutus-info">
            <div className="info-card">
              <h3>Place an Order!</h3> 
              <img src={alarm} alt="Place order" />
              <p>Place order through our <br /> website or Mobile app</p>
            </div>

            <div className="info-card">
              <h3>Track Progress</h3>
              <img src={cola} alt="Track progress" />
              <p>Your can track your order <br /> status with delivery time</p>
            </div>

            <div className="info-card">
              <h3>Get your Order!</h3>
              <img src={telephone} alt="Get your order" />

              <p>Receive your order at a <br /> lighting fast speed!</p>
            </div>
            <p className="aboutus-bottom">
              Order.UK simplifies the food ordering process. Browse through our
              diverse menu, select your favorite dishes, and proceed to
              checkout. Your delicious meal will be on its way to your doorstep
              in no time!
            </p>
          </div>
        </div>
      </div>

      <div className="riders">
        <div className="riders-in">
          <p>546+</p>
          <b>Registered Riders</b>
        </div>
        <hr />
        <div className="riders-in">
          <p>789,900+ </p>
          <b>Orders Delivered</b>
        </div>
        <hr />
        <div className="riders-in">
          <p>690+</p>
          <b>Restaurants Partnered</b>
        </div>
        <hr />
        <div className="riders-in">
          <p>17,457+ </p>
          <b>Food items</b>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
