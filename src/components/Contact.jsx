import "../css/contact.css";

function Contact() {

  return (

    <section className="contact" id="contact">

      <h2>Contact Me</h2>

      <p>
        I'm currently looking for Frontend Developer, React Developer and Software Developer opportunities.
      </p>

      <div className="contact-container">

        <div className="contact-box">

          <h3>Email</h3>

          <a href="mailto:vaishnavivasu4@gmail.com">
            vaishnavivasu4@gmail.com
          </a>

        </div>

        <div className="contact-box">

          <h3>Phone</h3>

          <a href="tel:+917356995618">
            +91 7356995618
          </a>

        </div>

        <div className="contact-box">

          <h3>LinkedIn</h3>

          <a
            href="https://www.linkedin.com/in/vaishnavi-vasu-a48594279/"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Profile
          </a>

        </div>

        <div className="contact-box">

          <h3>GitHub</h3>

          <a
            href="https://github.com/vasu-2000"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit GitHub
          </a>

        </div>

      </div>

    </section>

  );

}

export default Contact;