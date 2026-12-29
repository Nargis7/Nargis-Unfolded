
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

import ecommerceScreenshot from "../assets/ecommerce-screenshot.png";
import multiAgentScreenshot from "../assets/multi-agent-screenshot.png";
import airbnbScreenshot from "../assets/airbnb-screenshot.png";

import "./Projects.css";

const projects = [
  {
    number: "01",
    title: "MERN E-commerce",
    category: "FULL STACK DEVELOPMENT",
    description:
      "A complete shopping experience with authentication, products, cart and order management.",
    github: "https://github.com/Nargis7/mern-ecommerce-platform",
    live: "https://mern-ecommerce-platform-z6cz.vercel.app/",
    layout: "featured",
    color: "yellow",
    visual: "featured",
  },
  {
    number: "02",
    title: "Multi-Agent System",
    category: "GENERATIVE AI",
    description:
      "Exploring intelligent agents and collaborative AI workflows.",
    github: "https://github.com/Nargis7/Multi-Agents",
    layout: "small",
    color: "pink",
    visual: "agents",
  },
  {
    number: "03",
    title: "RAG Application",
    category: "LLM & RETRIEVAL",
    description:
      "Exploring document retrieval and context-aware AI responses.",
    github: "https://github.com/Nargis7/RAG",
    layout: "small",
    color: "mint",
    visual: "rag",
  },
  {
    number: "04",
    title: "NYC Airbnb Analysis",
    category: "DATA ANALYSIS",
    description:
      "Exploring NYC Airbnb listings through data analysis and visualization.",
    github: "https://github.com/Nargis7/nyc_airbnb_room",
    live: "https://nyc-airbnb-room-1.onrender.com/",
    layout: "wide",
    color: "pink",
    visual: "airbnb",
  },
];

// PROJECT VISUALS
function ProjectVisual({ type }) {
  // E-COMMERCE SCREENSHOT
  if (type === "featured") {
    return (
      <div className="visual-shopping">
        <img
          src={ecommerceScreenshot}
          alt="MERN E-commerce website screenshot"
          className="project-screenshot ecommerce-screenshot"
        />

        <span className="visual-flower flower-a">✿</span>
        <span className="visual-flower flower-b">✳</span>
      </div>
    );
  }

  // MULTI-AGENT SCREENSHOT
  if (type === "agents") {
    return (
      <div className="visual-agents">
        <img
          src={multiAgentScreenshot}
          alt="Multi-Agent System project screenshot"
          className="project-screenshot multi-agent-screenshot"
        />

        <span className="visual-flower flower-a">✿</span>
        <span className="visual-flower flower-b">✳</span>
      </div>
    );
  }

  // RAG APPLICATION VISUAL
  if (type === "rag") {
    return (
      <div className="visual-rag">
        <div className="rag-paper paper-one">
          <span>DOCUMENT 01</span>
          <i />
          <i />
          <i />
        </div>

        <div className="rag-paper paper-two">
          <span>DOCUMENT 02</span>
          <i />
          <i />
          <i />
        </div>

        <div className="rag-search">
          <span>⌕</span>
          <span>Ask your documents...</span>
        </div>

        <div className="rag-sparkle">✦</div>
      </div>
    );
  }

  // NYC AIRBNB SCREENSHOT
  if (type === "airbnb") {
    return (
      <div className="visual-airbnb">
        <img
          src={airbnbScreenshot}
          alt="NYC Airbnb Analysis project screenshot"
          className="project-screenshot airbnb-screenshot"
        />

        <span className="visual-flower flower-a">✿</span>
        <span className="visual-flower flower-b">✳</span>
      </div>
    );
  }

  return null;
}

// MAIN PROJECTS SECTION
function Projects() {
  return (
    <section className="projects-section" id="projects">

      {/* HEADING */}
      <div className="projects-heading">
        <span className="projects-eyebrow">
          ✿ A LITTLE COLLECTION OF MY WORK ✿
        </span>

        <h2>
          THE <span>CREATIVE FILES.</span>
        </h2>

        <p>
          Ideas, experiments and little things brought to life with code.
        </p>
      </div>

      {/* PROJECT COLLAGE */}
      <div className="projects-collage">

        {projects.map((project, index) => (
          <motion.div
            key={project.number}
            className={`collage-card ${project.layout} ${project.color}`}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.65,
              delay: index * 0.12,
            }}
          >
            <div className="collage-card-inner">

              {/* PROJECT INFORMATION */}
              <div className="collage-info">

                <div className="collage-topline">
                  <span>PROJECT NO. {project.number}</span>
                  <Sparkles size={17} />
                </div>

                <span className="collage-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                {/* PROJECT LINKS */}
                <div className="collage-actions">

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-live-link"
                      aria-label={`View live ${project.title} project`}
                    >
                      LIVE DEMO
                      <ArrowUpRight size={17} />
                    </a>
                  )}

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-github-link"
                    aria-label={`View ${project.title} GitHub repository`}
                  >
                    GITHUB
                    <ArrowUpRight size={17} />
                  </a>

                </div>
              </div>

              {/* PROJECT IMAGE / ILLUSTRATION */}
              <div className="collage-visual">
                <ProjectVisual type={project.visual} />
              </div>

            </div>

            <span className="card-corner-decoration">✿</span>
          </motion.div>
        ))}

        {/* OUTSIDE DECORATIONS */}
        <span className="collage-decoration decoration-left">✳</span>
        <span className="collage-decoration decoration-right">✿</span>

      </div>

      {/* FOOTER */}
      <div className="projects-footer">
        ✿ DESIGNED WITH CURIOSITY · BUILT WITH CODE ✿
      </div>

    </section>
  );
}

export default Projects;
