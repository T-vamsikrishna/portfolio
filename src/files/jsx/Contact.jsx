import React from "react";
import "../css/Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact-section">

      <div className="contact-overlay"></div>

      <div className="contact-content">

        <h1 className="contact-heading">Let's Connect</h1>

        <div className="contact-grid">

          <div className="contact-card">
            <div className="contact-icon" id="mail"><img src="/gmail.jpg" alt="" /></div>
            <h2>Email</h2>
            <p>tvamsikrishna173@gmail.com</p>
          </div>

          <div className="contact-card">
            <div className="contact-icon"><img src="phone.jpg" alt="" /></div>
            <h2>Phone</h2>
            <p>+91 8297266767</p>
          </div>

          <div className="contact-card">
            <div className="contact-icon"><img src="address.jpg" alt="" /></div>
            <h2>Location</h2>
            <p>Tenali, Guntur, Andhra Pradesh, India</p>
          </div>

        </div>

        <div className="social-section">

          <a
            href="https://github.com/T-vamsikrishna"
            target="_blank"
            rel="noreferrer"
            className="social-btn"
          >
            <p>github</p>
            <img src="githubb.png" alt="" />
          </a>

          <a
            href="https://www.linkedin.com/in/tadiboyina-vamsi-krishna-008740355/"
            target="_blank"
            rel="noreferrer"
            className="social-btn"
          >
            <p>Linkedin</p>
            <img src="linked.jpg" alt="" />
          </a>

          <a
            href="https://leetcode.com/u/T_vamsikrishna/"
            target="_blank"
            rel="noreferrer"
            className="social-btn"
          >
            <p>Leetcode</p>
            <img src="leetcode.png" alt="" />
          </a>

        </div>

      </div>

    </section>
  );
}

export default Contact;