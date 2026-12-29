
import { motion } from "framer-motion";
import "./About.css";

import nargisPhoto from "../assets/nargis-about.png";

function About() {
  return (
    <section className="about-section" id="about">

      <motion.div
        className="about-card"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >

        <span className="about-top-label">
          ✿ A LITTLE INTRODUCTION
        </span>

        <div className="about-flower flower-one">✿</div>
        <div className="about-flower flower-two">✳</div>

        <div className="about-layout">

          {/* LEFT: ORIGINAL PHOTO */}
          <motion.div
            className="about-image-side"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <img
              src={nargisPhoto}
              alt="Nargis Perween"
              className="about-photo"
            />
          </motion.div>

          {/* RIGHT: ABOUT TEXT */}
          <motion.div
            className="about-text-side"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15 }}
          >

            <span className="about-small-heading">
              GET TO KNOW ME
            </span>

            <h2 className="about-heading">
              ABOUT <span>ME</span>
            </h2>

            <div className="about-name-tag">
              Hello, I'm Nargis!
            </div>

            <p className="about-description">
              I'm a Computer Science student who loves
              building creative digital experiences.
              I'm passionate about Full Stack Development
              and exploring the world of Generative AI.
              Always curious, learning and growing.
            </p>

            <div className="about-bottom-line">
              Developer <span>✿</span> AI Enthusiast
            </div>

          </motion.div>

        </div>

      </motion.div>

    </section>
  );
}

export default About;
