import React from "react";
import Header from "./components/Header";
import Fast from "./components/Fast";
import Deals from "./components/Deals";
import PopularCategories from "./components/PopularCategories";
import Restoran from "./components/Restoran";
import Download from "./components/Download";
import AboutUs from "./components/AboutUs";
import Footer from "./components/Footer";

const App = () => {
  const menuItems = [
    "Home",
    "Browse Menu",
    "Special Offers",
    "Restaurants",
    "Track Order",
  ];
  return (
    <div>
      <Header menuItems={menuItems} />
      <Fast/>
      <Deals/>
      <PopularCategories/>
      <Restoran/>
      <Download/>
      <AboutUs/>
      <Footer/>
    </div>
  );
};

export default App;
