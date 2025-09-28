import { memo } from "react";
import "../footer/footer.css";
import { CgMail } from "react-icons/cg";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer id="footer">
      <a href="#" className="footerLogo">
        Zzix
      </a>
      <ul className="permaLinks">
        <li>
          <a href="#">Home</a>
        </li>
        <li>
          <a href="#about">About</a>
        </li>
        <li>
          <a href="#skills">Skills</a>
        </li>
        <li>
          <a href="#services">Services</a>
        </li>
        <li>
          <a href="#projects">Projects</a>
        </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>
      <div className="footerSocials">
        <a href="#" target="_balnk">
          <CgMail />
        </a>
        <a href="#" target="_balnk">
          <FaFacebook />
        </a>
        <a href="#" target="_balnk">
          <FaInstagram />
        </a>
      </div>
      <div className="footerCopyright">
        <small>
          &copy; <a href="#">Zzix</a> All Right Researved
        </small>
      </div>
    </footer>
  );
};

export default memo(Footer);
