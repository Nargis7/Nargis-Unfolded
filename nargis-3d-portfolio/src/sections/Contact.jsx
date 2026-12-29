
import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";

import nargisPhoto from "../assets/nargis-photo2.png";

import "./Contact.css";

function Contact() {
  const email = "nargisperween919@gmail.com";

  return (
    <section className="contact-section" id="contact">
      <motion.div
        className="contact-card"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className="contact-decoration contact-flower-one">
          ✿
        </span>

        <span className="contact-decoration contact-flower-two">
          ✳
        </span>

        <span className="contact-eyebrow">
          ✿ THE NEXT CHAPTER STARTS HERE
        </span>

        <div className="contact-content">
          <span className="contact-small-heading">
            HAVE A PROJECT IN MIND?
          </span>

          <h2>
            LET'S <span>CONNECT.</span>
          </h2>

          <p className="contact-description">
            I'm always excited to connect with new people,
            explore interesting ideas and collaborate on
            meaningful projects.
          </p>

          <a
            href={`mailto:${email}`}
            className="contact-button"
          >
            <Mail size={17} />
            Let's Talk
            <ArrowUpRight size={18} />
          </a>
        </div>

        {/* NARGIS CUTOUT PORTRAIT */}
        <motion.div
          className="contact-portrait"
          initial={{ opacity: 0, x: 45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <img
            src={nargisPhoto}
            alt="Nargis Perween"
          />
        </motion.div>

        <div className="contact-divider" />

        <div className="contact-bottom">
          <div className="contact-email">
            <span>DROP ME AN EMAIL</span>

            <a href={`mailto:${email}`}>
              {email}
            </a>
          </div>

          <div className="contact-socials">
            <span>FIND ME ON</span>

            <div className="contact-social-links">
              <a
                href="https://github.com/Nargis7"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <ArrowUpRight size={14} />
              </a>

              <a
                href="https://www.linkedin.com/in/nargis-p-511bab27b/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      <footer className="contact-footer">
        <span>DESIGNED & BUILT WITH ♡ BY NARGIS</span>
        <span>© 2026 · ALL RIGHTS RESERVED</span>
      </footer>
    </section>
  );
}

export default Contact;
