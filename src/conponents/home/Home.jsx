import { memo } from "react";
import "./home.css";
import Cv from "../../assets/cv.jpg";
import Me from "../../assets/portfolio.png";
import HomeSotial from "./HomeSotial";
const Home = () => {
  return (
    <div className="home">
      <div className="container home-comtainer">
        <h4>Hello I'm</h4>
        <h1>Zzix</h1>
        <h4 className="text-light">Front-End Developer</h4>

        <div className="btns">
          <a href={Cv} className="btn" download>
            Download Cv
          </a>
          <a href="#" className="btn btn-primary">
            Let's talk
          </a>
        </div>
        <div className="me">
          <img src={Me} alt="" />
        </div>
        <a href="#about" className="scrallDown">
          Scroll Down
        </a>
        <HomeSotial />
      </div>
    </div>
  );
};

export default memo(Home);
