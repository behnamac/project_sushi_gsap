import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useLanguage } from "../contexts/LanguageContext.jsx";
import LanguageSwitcher from "./LanguageSwitcher.jsx";
import { useEffect, useState } from "react";

import { getNavLinks } from "../../constants/index.js";

const Navbar = () => {
  const { t } = useLanguage();
  const navLinks = getNavLinks(t);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useGSAP(() => {
    // Initial entrance animation
    gsap.fromTo(
      ".navbar-brand",
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.8, ease: "power2.out" }
    );

    gsap.fromTo(
      ".navbar-nav .navbar-item",
      { opacity: 0, y: -20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.1,
        delay: 0.2,
      }
    );

    gsap.fromTo(
      ".navbar-actions",
      { opacity: 0, x: 30 },
      { opacity: 1, x: 0, duration: 0.8, ease: "power2.out", delay: 0.4 }
    );

    // Scroll-triggered background animation
    const navTween = gsap.timeline({
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });

    navTween.to(".navbar", {
      backgroundColor: "rgba(0, 0, 0, 0.8)",
      backdropFilter: "blur(20px)",
      borderBottomColor: "rgba(231, 211, 147, 0.3)",
      duration: 0.3,
      ease: "power1.inOut",
    });
  });

  return (
    <nav className={`navbar ${isScrolled ? "scrolled" : ""} navbar-fade-in`}>
      <div className="navbar-container">
        <a href="#home" className="navbar-brand">
          <img src="/images/logo.png" alt="logo" className="navbar-logo" />
          <span className="navbar-brand-text">Velvet Pour</span>
        </a>

        <ul className="navbar-nav">
          {navLinks.map((link) => (
            <li key={link.id} className="navbar-item">
              <a href={`#${link.id}`} className="navbar-link">
                {link.title}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar-actions">
          <LanguageSwitcher />
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
