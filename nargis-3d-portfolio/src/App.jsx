
import Navbar from "./components/Navbar";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Education from "./sections/Education";
import Internship from "./sections/Internship";
import Projects from "./sections/Projects";
import Certificates from "./sections/Certificates";
import Contact from "./sections/Contact";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Education />
        <Internship />
        <Projects />
        <Certificates />
        <Contact />
      </main>
    </>
  );
}

export default App;
