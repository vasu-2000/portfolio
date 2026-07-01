import "../css/about.css";

function About() {
  return (
    <section className="about" id="about">
      <h2>About Me</h2>

      <p>
        I am a passionate React JS Developer with experience in building responsive, user-friendly web applications. I have worked on live projects and academic applications using React.js, JavaScript, HTML, CSS, REST APIs, Git, and GitHub. I enjoy learning new technologies and developing solutions that improve user experiences.
      </p>

      <div className="about-container">

        <div className="about-box">
          <h3>Education</h3>
          <p>MCA Graduate</p>
        </div>

        <div className="about-box">
          <h3>Experience</h3>
          <p>React JS Intern</p>
        </div>

        <div className="about-box">
          <h3>Goal</h3>
          <p>Frontend / React Developer</p>
        </div>

      </div>
    </section>
  );
}

export default About;