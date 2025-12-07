import React, { useEffect, useRef } from 'react';
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { pinAndAnimate } from '../gsap_helper.js';

export default function Main() {


  
  gsap.registerPlugin(ScrollTrigger);

  const socialSidebar = useRef(null);


  function runInitialAnimations() {
    // timline mit default easing
    const onLoadTimeLine = gsap.timeline({ defaults: { ease: "power2.out" } });

    const socialIcons = socialSidebar.current.querySelectorAll('nav a');
    const lineSidebar = socialSidebar.current;

    onLoadTimeLine
       
        // Hineinsliden der Navigation Links und der Social Icons
        .from(socialIcons, {  y: -100, opacity: 0, duration: 1, stagger: 0.2, ease: "power2.out" }, 0.5)
        // Animiert die seitliche Linke von 0 bis nach unten - so sieht es aus, wie ein Strich gezogen würde.
        .to(lineSidebar,{ "--border-height": "100%", duration: 10}, 0)
        // Blendet den Hero Text ein
        .to('.hero-content h1', { opacity: 1, duration: 1 }, 0)
        .to('.hero-content h1', { delay:0.5, duration: 1.2, opacity: 1, color: 'var(--sienna)', "-webkit-text-stroke": "0px var(--sienna)", }, 0.5)
        // Der Title wird Linie um linie angezeigt
        .from('.hero-content .line', { x: 100, delay: 1, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power3.out" }, 0)
        // der Container mit der Flasche wird eingeblendet
        .to('.hero-bottle-wrapper', { opacity: 1, scale: 1, delay: 1.5, duration:1.3, ease: "power3.out" }, 0)
        // der Stempel wird eingeblendet
        .to('.hero-stamp', { opacity: 1, scale: 1, delay: 2, duration: 0.2, ease: "back.out(3)" }, 0)
        // kleiner Schütteleffekt auf dem stempel
        .to('.hero-stamp', { y: "+=5", x: "-=3", duration: 0.05, ease: "power1.InOut", yoyo: true }, 0);

    return onLoadTimeLine;
  }

function setupScrollAnimations() {

    const header = document.querySelector('header');
    const headerOffset = header ? header.offsetHeight - 1 : 0;

    // Mit gsap.matchMedia verschiedene Animationen für Desktop und Mobile definieren
    const mediaadjust = gsap.matchMedia();

    mediaadjust.add("(min-width: 769px)", () => {

           // 1. die Flasche wird gepinnt und bewegt sich vom Hero bis zur Intro Section
          pinAndAnimate({  
            id: "hero-to-intro", 
            trigger: ".hero",
            endTrigger: ".section-intro",
            pin: ".hero-bottle-wrapper",
            animations: [
                { target: ".hero-bottle", vars: { rotate: 0, scale: 0.8 } },
            ],
            headerOffset
          });

          // 2. die Flasche wird in der Intro Section animiert
          pinAndAnimate({  
            id: "intro-down", 
            trigger: ".section-intro",
            endTrigger: ".timeline-entry:nth-child(even)",
            pin: ".hero-bottle-wrapper",
            animations: [
                { target: ".hero-bottle", vars: { rotate: 10, scale: 0.7 } },
                { target: ".hero-bottle-wrapper", vars: { x: '30%' } },
            ],
            markers: true,
            headerOffset
          });

        // 3. die Flasche wir von links nach rechts bewegt
            pinAndAnimate({
              id: "letzte-anim",
              trigger: ".timeline-entry:nth-child(even)",
              endTrigger: ".timeline-entry:nth-child(odd)",
              pin: ".hero-bottle-wrapper",
              animations: [
                  { target: ".hero-bottle", vars: { rotate: -10, scale: 0.7 } },
                  { target: ".hero-bottle-wrapper", vars: { x: '-25%' } },
              ],    
              markers: true,
              headerOffset
            });
    });

    mediaadjust.add("(max-width: 768px)", () => {
          // Alternative Mobile Animation für die Flasche
          // Die Flasche wird nicht nach unten animiert
          gsap.to('.hero-bottle-wrapper', { 
              opacity: 1, 
              duration: 0,
              delay: 0.5,
          });
    });
  }   

  useEffect(() => {
    runInitialAnimations();
    setupScrollAnimations();

     ScrollTrigger.refresh();
  }, []);

  return (
      <main id="smooth-content">

  
    <div className="hero-bottle-wrapper">
      <img src="./images/image.png" alt="Crimson Fermentation Bottle"
        className="hero-bottle" />
    </div>

   
    <section className="hero vintage-hero">
      <div className="hero-content">
        
        <img src="./images/stamp.png" alt="Crimson Fermentation Stamp"
          className="hero-stamp" />
        <h1>
          <span className="line">Crimson</span>
          <span className="line highlight">Fermentation</span>
        </h1>
      </div>
    </section>

    <section className="section-intro">
      <div className="intro-grid">

        <div className="intro-left">
          <p className="small-title">Our Selection</p>
          <h2 className="main-heading">The Heritage Line</h2>
          <p className="description">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic
            suscipit soluta tenetur voluptatibus libero dolorum.
          </p>
          <a href="#" className="cta-box">Explore All</a>
        </div>

        <div className="intro-right">
          <div className="ingredients-log">
            <h3 className="ingredients-title">Brewed With</h3>

            <div className="ingredient-item">
              <div className="ingredient-qty">500ml</div>
              <div className="ingredient-text">
                <strong>Spring Water</strong>
                <p>Pure glacier-sourced for clarity and smoothness.</p>
              </div>
            </div>

            <div className="ingredient-item">
              <div className="ingredient-qty">250g</div>
              <div className="ingredient-text">
                <strong>Organic Barley</strong>
                <p>Locally malted for a rich, golden body.</p>
              </div>
            </div>

            <div className="ingredient-item">
              <div className="ingredient-qty">100g</div>
              <div className="ingredient-text">
                <strong>Wild Hops</strong>
                <p>Foraged from mountain slopes, slow-dried.</p>
              </div>
            </div>

            <div className="ingredient-item">
              <div className="ingredient-qty">50g</div>
              <div className="ingredient-text">
                <strong>Roasted Oak</strong>
                <p>Infused for warmth and oaky aroma.</p>
              </div>
            </div>

            <div className="ingredient-item">
              <div className="ingredient-qty">1%</div>
              <div className="ingredient-text">
                <strong>Natural Yeast</strong>
                <p>Wild fermented, slow-aged for balance.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="timeline-section">
      <h2 className="timeline-main-title">Our Timeline</h2>

     
      <div className="timeline-entry">
        <div className="timeline-left">
          <div className="timeline-date">1984</div>
          <img src="./images/first batch.png" alt="Vintage Brewery Photo"
            className="timeline-img" />
        </div>

        <div className="timeline-right">
          <h3 className="timeline-title">The First Batch</h3>
          <p className="timeline-description">
            Our journey began in a wooden barn nestled among oak trees.
            The first batch was brewed with hand-milled barley and patience.
          </p>
        </div>
      </div>

      <div className="timeline-entry">
        <div className="timeline-left">
          <div className="timeline-date">1989</div>
          <img src="./images/first batch.png" alt="Vintage Brewery Photo"
            className="timeline-img" />
        </div>

        <div className="timeline-right">
          <h3 className="timeline-title">The Fire Oak Revival</h3>
          <p className="timeline-description">
            A lightning storm sparked a fire that nearly ended our legacy.
            But from the ashes, we rebuilt — charred oak barrels, reclaimed
            tools, and a vow to never compromise the craft.
          </p>
        </div>
      </div>
    </section>

    <aside className="social-sidebar" ref={socialSidebar} style={{"--border-height":"0"}} >
      <nav>
        <a href="#" aria-label="Instagram">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M7.75 2A5.75 5.75 0 0 0 2 7.75v8.5A5.75 5.75 0 0 0 7.75 22h8.5A5.75 5.75 0 0 0 22 16.25v-8.5A5.75 5.75 0 0 0 16.25 2h-8.5Zm.5 1.5h7.5a4.25 4.25 0 0 1 4.25 4.25v7.5a4.25 4.25 0 0 1-4.25 4.25h-7.5a4.25 4.25 0 0 1-4.25-4.25v-7.5a4.25 4.25 0 0 1 4.25-4.25Zm8.5 2.75a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5Zm-5.25 1.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z" />
          </svg>
        </a>

        <a href="#" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-3.75 7.25h-.08a2.11 2.11 0 0 0-1.92 1.18V10.5h-2.5v6.75h2.5v-3.43c0-.87.65-1.57 1.45-1.57s1.3.7 1.3 1.57v3.43H18.5v-3.87c0-1.88-1.16-2.81-2.25-2.81ZM7.5 10.5H10V17.25H7.5V10.5Zm1.25-3a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5Z" />
          </svg>
        </a>

        <a href="#" aria-label="Twitter">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M21 5.92a8.18 8.18 0 0 1-2.36.65 4.12 4.12 0 0 0 1.8-2.27 8.21 8.21 0 0 1-2.6.99 4.1 4.1 0 0 0-7 3.73 11.65 11.65 0 0 1-8.46-4.3 4.1 4.1 0 0 0 1.27 5.48 4.07 4.07 0 0 1-1.86-.52v.05a4.1 4.1 0 0 0 3.29 4.02 4.07 4.07 0 0 1-1.85.07 4.1 4.1 0 0 0 3.83 2.85A8.24 8.24 0 0 1 2 19.53a11.62 11.62 0 0 0 6.29 1.84c7.55 0 11.68-6.26 11.68-11.68v-.53a8.36 8.36 0 0 0 2.06-2.13Z" />
          </svg>
        </a>
      </nav>
    </aside>
  </main>
  )
}
