"use client";
import { gsap } from "gsap";
import Header from "./components/Header";
import Main from "./components/Main";
import Footer from "./components/Footer";
import localFont from "next/font/local";
import { useEffect, useRef } from "react";

const veneer = localFont({
  src: "./fonts/Vaneer.woff",
}); 
veneer.className = "vaneer-font";




export default function Home() {

   const wrapper = useRef(null);


  useEffect(() => {
    if (wrapper.current) {
  
      // Initialize GSAP animations or any other effects here
      gsap.to(wrapper.current, { opacity: 1, duration: 1 });
    }
  }, []); 

  return (
    <div id="smooth-wrapper" ref={wrapper}>
      <Header  />
      <Main  />
      <Footer />
    </div>
  );
}
