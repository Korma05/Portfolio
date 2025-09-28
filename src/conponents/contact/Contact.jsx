import { memo } from "react";
import "../contact/contact.css";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { CgMail } from "react-icons/cg";
import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
const ContactData = [
  {
    id: 1,
    icon: <CgMail />,
    title: "Email",
    info: "ahmedkaidi05@gamil.com",
    link: "mailto:test@gmail.com",
  },
  {
    id: 2,
    icon: <FaFacebook />,
    title: "Messenger",
    info: "Facebook",
    link: "https://www.facebook.com/1vs40",
  },
  {
    id: 3,
    icon: <FaInstagram />,
    title: "Instagram",
    info: "1vs4444",
    link: "https://www.instagram.com/1vs4444",
  },
];

const Contact = () => {
  const form = useRef();
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm("service_4qqjhaf", "template_ykqif9n", form.current, {
      publicKey: "Tb_BtGcl-DpjH8rQY",
    });
    e.target.reset();
  };
  return (
    <div className="contact" id="contact">
      <div className="topSection">
        <h5>What Skills I Have</h5>
        <h2>My Experience</h2>
      </div>
      <div className="container contactContainer">
        <div className="contactOptions">
          {ContactData.map(({ id, title, icon, info, link }) => (
            <article key={id} className="contactOption">
              {icon}
              <h4>{title}</h4>
              <h5>{info}</h5>
              <a href={link} target="_blank">
                Send Message
              </a>
            </article>
          ))}
        </div>
        <form ref={form} onSubmit={sendEmail}>
          <input type="text" placeholder="Full Name" name="name" />
          <input type="email" placeholder="Your Email" name="email" />
          <textarea name="message" rows={10} placeholder="Enter Your Message" />
          <button className="btn btn-primary">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default memo(Contact);
