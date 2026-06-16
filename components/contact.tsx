import React from "react";
// @ts-ignore: allow side-effect CSS import without module declarations
import "../styles/contact.css";
import { ScrollAnimation } from "./ScrollAnimation";

const ContactSection = () => {
  return (
    <section id="contact">
    <ScrollAnimation>
    <div id="page-5">
      <div id="p5-content">
        <h1>
          you can get in touch with me via{" "}
          <span>
                        <a id="mail" href="https://mail.google.com/mail/?view=cm&fs=1&to=rahulsssuthar@gmail.com" target="_blank" rel="noopener noreferrer">
                          mail
                        </a>
          </span>,{" "}
          <span>
            <a id="insta" href="#" target="_blank" rel="noopener noreferrer">
              instagram
            </a>
          </span>{" "}
          or{" "}
          <span>
            <a id="linkedin" href="https://www.linkedin.com/in/rahul-suthar-95a16329a" target="_blank" rel="noopener noreferrer">
              linkedIn
            </a>
          </span>.
        </h1>
      </div>
    </div>
    </ScrollAnimation>
    </section>
  );
};

export default ContactSection;
