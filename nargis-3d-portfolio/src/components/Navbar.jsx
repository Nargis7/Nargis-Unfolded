
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { useState } from "react";
import "./Navbar.css";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Internship", href: "#internship" },
  { name: "Projects", href: "#projects" },
  { name: "Certificates", href: "#certificates" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <a href="#home" className="nav-logo">
        Nargis<span>.</span>
      </a>

      <div className={`nav-links ${open ? "active" : ""}`}>
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setOpen(false)}
          >
            {link.name}
          </a>
        ))}
      </div>

      <button
        className="nav-menu"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
        aria-expanded={open}
      >
        <Menu size={22} />
      </button>
    </motion.nav>
  );
}

export default Navbar;
