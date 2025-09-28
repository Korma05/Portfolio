import { memo } from "react";
import Home from "./conponents/home/Home";
import About from "./conponents/home/About/About";
import Skills from "./conponents/home/Skills/Skills";
import Projects from "./conponents/home/Projects/Projects";
import Contact from "./conponents/contact/Contact";
import Footer from "./conponents/footer/Footer";
import Services from "./conponents/services/Services";
import Nav from "./conponents/nav/nav";

const App = () => {
  return (
    <div className="App">
      <Home />
      <Nav />
      <About />
      <Skills />
      <Projects />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
};

export default memo(App);
