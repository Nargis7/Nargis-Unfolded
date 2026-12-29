
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Sparkles,
} from "lucide-react";

import nitCertificate from "../assets/nit-certificate.png";
import tataCertificate from "../assets/tata-steel-certificate.png";

import "./Internship.css";

const internships = [
  {
    number: "01",
    company: "NIT Jamshedpur",
    role: "Research Intern",
    duration: "MAY 2026 — SEPTEMBER 2026",
    category: "RESEARCH INTERNSHIP",
    description:
      "Worked on Federated Learning research, exploring different algorithms and evaluating their behaviour across IID and non-IID datasets.",
    skills: [
      "Python",
      "Federated Learning",
      "FedAvg",
      "FedProx",
      "SCAFFOLD",
      "MOON",
      "Ditto",
    ],
    certificate: nitCertificate,
    certificateName: "NIT Jamshedpur Internship Certificate",
    color: "nit-internship",
  },
  {
    number: "02",
    company: "Tata Steel",
    role: "Intern",
    duration: "June 2025 — July 2025",
    category: "INDUSTRY EXPERIENCE",
    description:
      "Worked on a dashboard-related task, gaining practical exposure to development and working with real-world requirements.",
    skills: [
      "Dashboard Development",
      "Data Visualization",
      "Development",
    ],
    certificate: tataCertificate,
    certificateName: "Tata Steel Internship Certificate",
    color: "tata-internship",
  },
];

function Internship() {
  return (
    <section className="internship-section" id="internship">

      <div className="internship-heading">
        <span>✿ LEARNING BEYOND THE CLASSROOM ✿</span>

        <h2>
          MY <em>EXPERIENCE.</em>
        </h2>

        <p>
          Places where curiosity turned into practical experience.
        </p>
      </div>

      <div className="internship-list">
        {internships.map((internship, index) => (
          <motion.article
            key={internship.number}
            className={`internship-card ${internship.color}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: index * 0.15 }}
          >
            <div className="internship-card-top">
              <span>EXPERIENCE NO. {internship.number}</span>
              <Sparkles size={19} />
            </div>

            <div className="internship-main">

              <div className="internship-info">
                <span className="internship-category">
                  {internship.category}
                </span>

                <h3>{internship.role}</h3>

                <h4>{internship.company}</h4>

                <span className="internship-duration">
                  {internship.duration}
                </span>

                <p>{internship.description}</p>

                <div className="internship-tags">
                  {internship.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>

              <div className="internship-certificate-area">
                <div className="certificate-label">
                  <Award size={18} />
                  <span>THE CERTIFICATE</span>
                </div>

                <a
                  href={internship.certificate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certificate-image-link"
                  aria-label={`View ${internship.certificateName}`}
                >
                  <img
                    src={internship.certificate}
                    alt={internship.certificateName}
                    className="internship-certificate-image"
                  />

                  <span className="certificate-open">
                    <ArrowUpRight size={19} />
                  </span>
                </a>

                <span className="certificate-caption">
                  A LITTLE MILESTONE ✿
                </span>
              </div>

            </div>

            <div className="internship-card-bottom">
              <span>EXPERIENCE · GROWTH · LEARNING</span>
              <span className="internship-decoration">✿</span>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="internship-footer">
        ✳ EVERY EXPERIENCE ADDS SOMETHING NEW ✳
      </div>

    </section>
  );
}

export default Internship;
