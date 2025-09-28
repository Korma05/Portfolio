import { memo } from "react";
import "../Skills/skills.css";
import Css from "../../../assets/css-3-svgrepo-com.svg";
import Js from "../../../assets/js-svgrepo-com.svg";
import React from "../../../assets/reactjs-svgrepo-com.svg";
import Tailwind from "../../../assets/tailwindcss-icon-svgrepo-com.svg";
import NodeJs from "../../../assets/nodejs-icon-svgrepo-com.svg";
import Figma from "../../../assets/figma-svgrepo-com.svg";
import ExpressJs from "../../../assets/express-svgrepo-com.svg";
import Mongo from "../../../assets/mongo-svgrepo-com.svg";

const SkillsData = [
  {
    id: 0,
    image: Css,
    title: "CSS",
    disc: "User Interface",
  },
  {
    id: 1,
    image: Js,
    title: "JavaScript",
    disc: "Interaction",
  },
  {
    id: 2,
    image: React,
    title: "React Js",
    disc: "FrameWork",
  },
  {
    id: 3,
    image: Tailwind,
    title: "TailwindCss",
    disc: "User InterFace",
  },
  {
    id: 4,
    image: NodeJs,
    title: "NodeJs",
    disc: "Web Server",
  },
  {
    id: 5,
    image: Figma,
    title: "Figma",
    disc: "Design Tool",
  },
  {
    id: 6,
    image: ExpressJs,
    title: "ExpressJS",
    disc: "Node FramWork",
  },
  {
    id: 7,
    image: Mongo,
    title: "MongoDB",
    disc: "Database",
  },
];

const Skills = () => {
  return (
    <div className="Skills" id="skills">
      <div className="topSection">
        <h5>What Skills I Have</h5>
        <h2>My Experience</h2>
      </div>
      <div className="container containerSkills">
        {SkillsData.map(({ id, title, disc, image }) => {
          return (
            <article className="cardSkill">
              <div className="icon">
                <img src={image} alt="" />
              </div>
              <div className="content">
                <h4>{title}</h4>
                <p className="textLight">{disc}</p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default memo(Skills);
