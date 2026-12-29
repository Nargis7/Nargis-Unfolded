
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import "./Education.css";

const educationData = [
  {
    number: "01",
    year: "2023 — 2027",
    title: "B.Tech",
    subtitle: "Computer Science & Engineering",
    institute: "ARKA JAIN University",
    location: "Jamshedpur, Jharkhand",
    result: "UNDERGRADUATE DEGREE",
    className: "degree-card",
  },
  {
    number: "02",
    year: "2020 — 2022",
    title: "Intermediate",
    subtitle: "Higher Secondary Education",
    institute: "Karim City College",
    location: "Jamshedpur, Jharkhand",
    result: "JAC BOARD · 84%",
    className: "intermediate-card",
  },
  {
    number: "03",
    year: "2020",
    title: "Matriculation",
    subtitle: "Secondary Education",
    institute: "Gayatri Sikhsha Niketan",
    location: "Jamshedpur, Jharkhand",
    result: "CBSE BOARD · 69.7%",
    className: "school-card",
  },
];

function Education() {
  return (
    <section className="education-section" id="education">

      <div className="education-top">
        <div>
          <span className="education-eyebrow">
            ✿ A FEW CHAPTERS FROM MY JOURNEY
          </span>

          <h2>
            The learning
            <br />
            <em>never stops.</em>
          </h2>
        </div>
      </div>

      <div className="education-cards">
        {educationData.map((item, index) => (
          <motion.article
            key={item.number}
            className={`education-card ${item.className}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.65,
              delay: index * 0.15,
            }}
          >
            <div className="education-card-header">
              <span>CHAPTER {item.number}</span>
              <GraduationCap size={21} />
            </div>

            <span className="education-year">{item.year}</span>

            <h3>{item.title}</h3>
            <p className="education-subtitle">{item.subtitle}</p>

            <div className="education-divider" />

            <h4>{item.institute}</h4>
            <p className="education-location">{item.location}</p>

            <div className="education-result">
              {item.result}
            </div>

            <span className="education-card-number">
              {item.number}
            </span>

            <span className="education-flower">✿</span>
          </motion.article>
        ))}
      </div>

      <div className="education-bottom">
        <span>✳ CURIOUS MIND. CONTINUOUS GROWTH.</span>
        <span>MADE OF DREAMS & DETERMINATION ✿</span>
      </div>

    </section>
  );
}

export default Education;
