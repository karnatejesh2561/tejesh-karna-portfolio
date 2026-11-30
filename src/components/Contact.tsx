import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:tejeshkarna108@gmail.com" data-cursor="disable">
                tejeshkarna108@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+918309992561" data-cursor="disable">
                +91 8309992561
              </a>
            </p>
            <h4>Location</h4>
            <p>Hyderabad, India</p>
            <h4>Open to</h4>
            <p>Remote & Relocation</p>
            <h4>Education</h4>
            <p>
              M.Sc. in Computers
              <br />
              Jagan&apos;s Degree College, Vikram Simhapuri University
              <br />
              2026 - Present
              <br />
              B.Com • 2019 - 2022
            </p>
            <h4>Certifications</h4>
            <p>
              Salesforce Certified Platform Developer I • Jul 2025 - Nov 2026
              <br />
              React.js Certification • 2022 - Jul 2023
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/karnatejesh2561"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/tkarna/"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
            <a
              href="https://www.instagram.com/tejesh_reddy__"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Instagram <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Tejesh Karna</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
