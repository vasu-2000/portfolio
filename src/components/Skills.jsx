import "../css/skills.css";

function Skills() {

  const skills = [
    "React.js",
    "JavaScript",
    "HTML",
    "CSS",
    "Bootstrap",
    "Git",
    "GitHub",
    "MySQL",
    "Postman",
    "Swagger"
  ];

  return (

    <section className="skills" id="skills">

      <h2>Skills</h2>

      <div className="skills-grid">

        {skills.map((skill,index)=>(
          <div className="skill-card" key={index}>
            {skill}
          </div>
        ))}

      </div>

    </section>

  );
}

export default Skills;