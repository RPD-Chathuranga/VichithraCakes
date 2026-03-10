import React, {useEffect}from "react";
import AOS from "aos";                    // <-- Import AOS
import "aos/dist/aos.css"; 

import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Category from "./components/Category";
import Blogs from "./components/Blogs";
import Newsletter from "./components/Newsletter";
import Review from "./components/Review";
import Footer from "./components/Footer";


function App() {

  useEffect(() => {
    AOS.init({
      duration: 1000, // 1 second fade
      once: true,     // animate only once
    });
  }, []);


  return (
    <div>
      <Nav/>
      <Hero />
      <Category/>
      <Blogs/>
      <Newsletter/>
      <Review/>
      <Footer/>
    </div>
  );
}

export default App;
