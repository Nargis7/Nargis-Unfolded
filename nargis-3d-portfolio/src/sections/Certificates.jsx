
import { motion } from "framer-motion";
import { ArrowUpRight, Award, Sparkles } from "lucide-react";

import frontendCert from "../assets/hackerrank-frontend.png";
import sqlCert from "../assets/infosys-sql.png";
import genaiCert from "../assets/genai-academy.png";
import pythonCert from "../assets/kaggle-python.png";
import challengeCert from "../assets/no-hands-challenge.png";

import "./Certificates.css";

const certificates = [
  {
    number: "01",
    title: "Frontend Developer",
    issuer: "HackerRank",
    category: "WEB DEVELOPMENT",
    image: frontendCert,
    color: "cert-yellow",
    rotation: "rotate-left",
  },
  {
    number: "02",
    title: "Database & SQL",
    issuer: "Infosys",
    category: "DATABASE",
    image: sqlCert,
    color: "cert-pink",
    rotation: "rotate-right",
  },
  {
    number: "03",
    title: "Generative AI Academy",
    issuer: "Gen AI Academy",
    category: "GENERATIVE AI",
    image: genaiCert,
    color: "cert-cream",
    rotation: "rotate-left",
  },
  {
    number: "04",
    title: "Python",
    issuer: "Kaggle",
    category: "PROGRAMMING",
    image: pythonCert,
    color: "cert-mint",
    rotation: "rotate-right",
  },
  {
    number: "05",
    title: "No Hands Challenge",
    issuer: "WeMakeDevs",
    category: "CHALLENGE",
    image: challengeCert,
    color: "cert-pink",
    rotation: "rotate-left",
  },
];

function Certificates() {
  return (
    <section className="certificates-section" id="certificates">

      <div className="certificates-heading">
        <span className="certificates-eyebrow">
          ✿ LITTLE MILESTONES, BIG MEMORIES ✿
        </span>

        <h2>
          My little
          <br />
          <em>achievements.</em>
        </h2>

        <p>
          Every certificate tells a story of learning, trying and growing.
        </p>
      </div>

      <div className="certificates-collage">

        {certificates.map((cert, index) => (
          <motion.article
            key={cert.number}
            className={`certificate-card ${cert.color} ${cert.rotation} certificate-${index + 1}`}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: index * 0.12,
            }}
          >
            <div className="certificate-card-top">
              <span>MEMORY NO. {cert.number}</span>
              <Sparkles size={16} />
            </div>

            <a
              href={cert.image}
              target="_blank"
              rel="noopener noreferrer"
              className="certificate-photo"
              aria-label={`View ${cert.title} certificate`}
            >
              <img
                src={cert.image}
                alt={`${cert.title} certificate issued by ${cert.issuer}`}
              />

              <span className="certificate-zoom">
                <ArrowUpRight size={20} />
              </span>
            </a>

            <div className="certificate-details">
              <span className="certificate-category">
                {cert.category}
              </span>

              <h3>{cert.title}</h3>

              <div className="certificate-issuer">
                <Award size={15} />
                <span>{cert.issuer}</span>
              </div>
            </div>

            <span className="certificate-card-flower">✿</span>
          </motion.article>
        ))}

        <span className="certificate-decoration decoration-one">✳</span>
        <span className="certificate-decoration decoration-two">✿</span>
        <span className="certificate-decoration decoration-three">✧</span>

      </div>

      <div className="certificates-footer">
        ✳ LEARNING NEVER GOES OUT OF STYLE ✳
      </div>

    </section>
  );
}

export default Certificates;
