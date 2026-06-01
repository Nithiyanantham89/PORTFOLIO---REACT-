import React from "react";

const Contact = () => {
  return (
    <div className="contact-section">

      <h2 className="section-title">
        Contact Me
      </h2>

      <p className="section-subtitle">
        Interested in working together or discussing
        opportunities? Feel free to reach out.
      </p>

      <div className="contact-container">

        {/* Contact Info */}
        <div className="contact-info">

          <div className="contact-card">

            <h3>Email</h3>

            <p>
                nithiyanatham.engg@gmail.com
            </p>

          </div>

          <div className="contact-card">

            <h3>Location</h3>

            <p>
              Tiruppur, Tamil Nadu, India
            </p>

          </div>

          <div className="contact-card">

            <h3>Availability</h3>

            <p>
              Open to Full-Time Opportunities
            </p>

          </div>

        </div>

        {/* Contact Form */}
        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <input
            type="text"
            placeholder="Subject"
            required
          />

          <textarea
            rows="6"
            placeholder="Your Message"
            required
          />

          <button
            type="submit"
            className="btn btn-primary"
          >
            Send Message
          </button>

        </form>

      </div>

      {/* Social Links */}
      <div className="social-links">

        <a
          href="https://github.com/Nithiyanantham89"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>

        <a
          href="https://linkedin.com/in/nithiyanantham-k-19074329b"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>

        <a href="mailto:nithiyanantham.engg@gmail.com">
          Email
        </a>

      </div>

    </div>
  );
};

export default Contact;