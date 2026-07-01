import "../css/experience.css";

function Experience() {
  return (
    <section className="experience" id="experience">
      <h2>Experience</h2>

      <div className="experience-container">

        <div className="experience-card">
          <h3>React JS Developer</h3>

          <h4>Oryson Designs</h4>

          <p className="duration">
            Present
          </p>

          <p>
            Currently working as a React JS Developer on a live NGO Management
            System project. Responsible for developing responsive user interfaces,
            integrating APIs, building reusable React components, and collaborating
            with the development team to deliver scalable web solutions.
          </p>

          <ul>
            <li>Developing React.js-based user interfaces.</li>
            <li>Working on NGO Management System modules.</li>
            <li>API integration and data handling.</li>
            <li>Building reusable and maintainable components.</li>
            <li>Using Git and GitHub for version control.</li>
            <li>Participating in code reviews and pull requests.</li>
          </ul>
        </div>

        <div className="experience-card">
          <h3>Frontend Developer Intern</h3>

          <h4>Vonnue Innovation Pvt. Ltd.</h4>

          <p className="duration">
            4 Months Internship
          </p>

          <p>
            Gained hands-on experience in frontend development by building
            responsive and pixel-perfect web pages using modern web technologies.
          </p>

          <ul>
            <li>Developed responsive web pages using HTML5, CSS3 and Bootstrap.</li>
            <li>Created UI clones inspired by Azure, Flipkart and Spotify.</li>
            <li>Improved website responsiveness across devices.</li>
            <li>Worked with reusable frontend components.</li>
            <li>Enhanced debugging and problem-solving skills.</li>
          </ul>
        </div>

      </div>
    </section>
  );
}

export default Experience;