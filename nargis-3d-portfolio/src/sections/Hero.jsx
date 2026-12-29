
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import nargisPhoto from "../assets/nargis-photo.png";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      {/* MAIN PORTFOLIO COVER */}
      <div className="hero-cover">

        {/* FLORAL DECORATION */}
        <div className="hero-flower flower-top">✿</div>

        {/* LEFT CONTENT */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
        >
          <p className="hero-label">
            CREATIVE DEVELOPER • AI ENTHUSIAST
          </p>

          <h1>PORTFOLIO</h1>

          {/* NAME PILL */}
          <div className="hero-name-pill">
            NARGIS PERWEEN
          </div>

          <p className="hero-description">
            Building beautiful digital experiences and
            intelligent solutions through code.
            Always curious, always learning, always creating.
          </p>

          {/* BUTTONS */}
          <div className="hero-buttons">
            <a
              href="https://drive.google.com/file/d/1JQ5PRL1Cu_TPC614x3nsYtYds3_S7aL0/view?usp=drivesdk"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-primary"
            >
              View My Resume
              <ArrowUpRight size={17} />
            </a>

            <a href="#contact" className="hero-secondary">
              Contact Me
            </a>
          </div>

          {/* SOCIAL LINKS */}
          <div className="hero-socials">
            <a
              href="https://github.com/Nargis7"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/nargis-p-511bab27b/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://x.com/Nargisparween07"
              target="_blank"
              rel="noreferrer"
            >
              X ↗
            </a>
          </div>
        </motion.div>

        {/* RIGHT SIDE PHOTO */}
        <motion.div
          className="hero-portrait"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.1, delay: 0.2 }}
        >
          <img
            src={nargisPhoto}
            alt="Nargis Perween"
            className="portrait-image"
          />
        </motion.div>

        {/* SMALL DECORATIONS */}
        <div className="hero-flower flower-bottom">✿</div>
        <div className="hero-star">✳</div>

      </div>

      {/* SCROLL INDICATOR */}
      <a href="#about" className="scroll-indicator">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={15} />
      </a>

    </section>
  );
}

export default Hero;
