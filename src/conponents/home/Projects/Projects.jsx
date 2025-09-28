import { memo } from "react";
import "../Projects/projects.css";
import imageOne from "../../../assets/imageOne.png";
import imageTwo from "../../../assets/imagetwo.png";
import imageThree from "../../../assets/imagethree.png";

const projectsData = [
  {
    id: 1,
    image: imageOne,
    title: "To-Do List App",
    demo: "https://korma05.github.io/React-To-Do-ListApp/",
    github: "https://github.com/Korma05/React-To-Do-ListApp",
  },
  {
    id: 2,
    image: imageTwo,
    title: "Islamic prayer times",
    demo: "https://korma05.github.io/prayer/",
    github: "https://github.com/Korma05/prayer",
  },
  {
    id: 3,
    image: imageThree,
    title: "CRUDs Operating System",
    demo: "https://korma05.github.io/CRUDs-System/",
    github: "https://github.com/Korma05/CRUDs-System",
  },
  {
    id: 4,
    image: imageOne,
    title: "Portfolio Item 4",
    demo: "https://korma05.github.io/React-To-Do-ListApp/",
    github: "https://github.com/Korma05/React-To-Do-ListApp",
  },
  {
    id: 5,
    image: imageTwo,
    title: "Portfolio Item 5",
    demo: "https://korma05.github.io/prayer/",
    github: "https://github.com/Korma05/prayer",
  },
  {
    id: 6,
    image: imageThree,
    title: "Portfolio Item 6",
    demo: "https://korma05.github.io/CRUDs-System/",
    github: "https://github.com/Korma05/CRUDs-System",
  },
];
const Projects = () => {
  return (
    <section className="Projects" id="projects">
      <div className="topSection">
        <h5>Get To Know</h5>
        <h2>About Me</h2>
      </div>
      <div className="container projects-container">
        {projectsData.map(({ id, title, image, demo, github }) => (
          <article key={id} className="portfolio-item">
            <div className="portfolio-image">
              <img src={image} alt="" />
            </div>
            <h3>{title}</h3>
            <div className="portfolio-btn">
              <a href={github} target="_blank" className="btn">
                GitHub
              </a>
              <a href={demo} target="_blank" className="btn btn-primary">
                Live Demo
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default memo(Projects);
