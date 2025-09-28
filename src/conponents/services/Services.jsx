import { memo } from "react";
import "../services/services.css";
import { MdDesignServices } from "react-icons/md";
import { FaRocket } from "react-icons/fa";
import { FaCode } from "react-icons/fa";

const CardData = [
  {
    id: 1,
    icon: <MdDesignServices />,
    title: "Web Design",
    text: "lorem lorem lorem lorem lorem lorem lorem orem orem",
  },
  {
    id: 2,
    icon: <FaRocket />,
    title: "Fast Performance",
    text: "lorem lorem lorem lorem lorem lorem lorem orem orem",
  },
  {
    id: 3,
    icon: <FaCode />,
    title: "Clean Code",
    text: "lorem lorem lorem lorem lorem lorem lorem orem orem",
  },
];

const Services = () => {
  return (
    <div className="services" id="services">
      <div className="topSection">
        <h5>What I Offer</h5>
        <h2>Services</h2>
      </div>
      <div className="container containerServices">
        <article className="cards">
          {CardData.map((card) => (
            <div className="card">
              <div className="icon">{card.icon}</div>
              <h2>{card.title}</h2>
              <p>{card.text}</p>
            </div>
          ))}
        </article>
      </div>
    </div>
  );
};

export default memo(Services);
