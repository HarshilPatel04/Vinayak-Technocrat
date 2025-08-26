import "../styles/globals.css";
import "aos/dist/aos.css";
import AOS from "aos";
import { useEffect } from "react";
import { useRouter } from "next/router";

export default function App({ Component, pageProps }) {
  const router = useRouter();

  // ✅ Initialize AOS (Animate On Scroll)
  useEffect(() => {
    AOS.init({
      once: true,             // Animate only once
      duration: 700,          // Animation duration
      easing: "ease-in-out",  // Animation style
      offset: 50,             // Trigger offset
    });
  }, []);

  // ✅ Scroll to hash (e.g., #about) after route change
  useEffect(() => {
    const handleHashScroll = () => {
      const hash = window.location.hash;
      if (hash) {
        const el = document.querySelector(hash);
        if (el) {
          setTimeout(() => {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 100); // Delay ensures DOM is rendered
        }
      }
    };

    handleHashScroll();
    router.events.on("routeChangeComplete", handleHashScroll);

    return () => {
      router.events.off("routeChangeComplete", handleHashScroll);
    };
  }, [router]);

  return <Component {...pageProps} />;
}
