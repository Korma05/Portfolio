import { memo } from "react";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaDribbble } from "react-icons/fa";

const HomeSotial = () => {
  return (
    <div className="homeSotial">
      <a href="#" target="_blank">
        <FaLinkedin />
      </a>
      <a href="https://github.com/Korma05" target="_blank">
        <FaGithub />
      </a>
      <a href="#" target="_blank">
        <FaDribbble />
      </a>
    </div>
  );
};

export default memo(HomeSotial);
