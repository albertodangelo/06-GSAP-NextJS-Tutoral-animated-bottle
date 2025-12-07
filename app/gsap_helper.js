import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

  /* ==============================================
  // Wiederverwendbare scrollbasierende Animationen
  // =============================================== */

  export function pinAndAnimate({
    trigger,
    endTrigger,
    pin,
    animations,
    markers = true,
    headerOffset = 0,
    id
  }) {
    // Definiert die Scroll Endposition mit einem Offset für den Header
    const end = `top top+=${headerOffset}`;

    // Eine Timeline für die ScrollTrigger Animationen
    const tl = gsap.timeline({
      scrollTrigger: {
        id: id,
        trigger,
        start: `top top+=${headerOffset}`,
        endTrigger,
        end,
        scrub: true,
        pin,
        pinSpacing: false,
        markers: markers,
        invalidateOnRefresh: true, // Wichtig für Browsergrößenänderungen
      }
    });

    // Füge die Animationen zur Timeline hinzu
    animations.forEach(({target, vars, position = 0}) => {
      tl.to(target, vars, position);
    });
    return tl;
  }