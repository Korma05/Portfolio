import { memo } from "react";
import "./about.css";
import imgaeMe from "../../../assets/portfolio.png";
import { FaAward } from "react-icons/fa";
import { FiUsers } from "react-icons/fi";
import { VscFolderLibrary } from "react-icons/vsc";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="topSection">
        <h5>Get To Know</h5>
        <h2>About Me</h2>
      </div>
      <div className="container aboutContainer">
        <div className="aboutMe">
          <div className="aboutMeImage">
            <img src={imgaeMe} alt="" />
          </div>
        </div>
        <div className="aboutContent">
          <div className="aboutCards">
            <div className="aboutCard">
              <FaAward className="icon" />
              <h5>Experience</h5>
              <small>3+ years working</small>
            </div>
            <div className="aboutCard">
              <FiUsers className="icon" />
              <h5>Clients</h5>
              <small>200+ worldwide</small>
            </div>
            <div className="aboutCard">
              <VscFolderLibrary className="icon" />
              <h5>Projects</h5>
              <small>80+ Completed</small>
            </div>
          </div>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Pariatur
            dolorum quasi praesentium, quae suscipit modi tenetur cum aliquam ut
            recusandae eaque ex sint fugiat minima? Iusto, voluptate voluptatem!
            Iure, culpa?
          </p>
          <a href="#contact" className="btn btn-primary">
            Let's Talk
          </a>
        </div>
      </div>
    </section>
  );
};

export default memo(About);
