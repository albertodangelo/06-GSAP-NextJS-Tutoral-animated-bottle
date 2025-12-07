"use client";
import React, { useEffect, useRef } from 'react'
import { gsap } from "gsap";

export default function Header() {

    const mobileMenu = useRef(null);
    const headerTop = useRef(null);
    const desktopNavRef = useRef(null);

    function runInitialAnimations() {
        // Holt alle a-Tags aus der desktop-nav
        const desktopNavLinks = desktopNavRef.current.querySelectorAll('a');

        // timline mit default easing
        const onLoadTimeLine = gsap.timeline({ defaults: { ease: "power2.out" } });

        onLoadTimeLine
            // Animiert den Header und die borders. 0 bedeutet, dass es gleichzeitig mit dem nächsten Effekt startet.
            .to(headerTop.current, { "--border-width": "100%", duration: 3 }, 0)
            // Hineinsliden der Navigation Links und der Social Icons
            .from(desktopNavLinks, { y: -100, opacity: 0, duration: 1, stagger: 0.2, ease: "power2.out" }, 0.5);

        return onLoadTimeLine;
    }

    // Toggle mobile menu
    function toggleMobileNav() {
        mobileMenu.current.classList.toggle('show');
    }

    useEffect(() => {
        runInitialAnimations();
    }, []);

    return (
        <header style={{ "--border-width": "0;" }} ref={headerTop}>
            <div className="header-inner">

                <div className="logo" >CraftEdge</div>


                <nav className="desktop-nav" ref={desktopNavRef}>
                    <a target="_blank" href="https://www.youtube.com/watch?v=sND4EO6L4vA&list=PLzKme01IAXkJOMM7YsDWmpGZyRihv3F1m&index=6">Kursvideo</a>
                    <a href="#">Features</a>
                    <a href="#">Product</a>
                    <a href="#">Contact</a>
                </nav>


                <div className="hamburger" onClick={toggleMobileNav}>
                    <div></div>
                    <div></div>
                    <div></div>
                </div>
            </div>

            <div className="mobile-nav" id="mobileMenu" ref={mobileMenu}>
                <a href="#">Home</a>
                <a href="#">Features</a>
                <a href="#">Product</a>
                <a href="#">Contact</a>
            </div>
        </header>
    )
}
