import "../css/projects.css";

function Projects() {
  const projects = [
    {
      title: "NGO Management System",
      duration: "2026 - Present",
      status: "🚀 Currently Working",
      description:
        "Developing a web-based NGO Management System to streamline program management, beneficiary tracking, role-based access, and reporting. The application helps coordinators and administrators efficiently manage NGO activities across multiple regions.",

      technologies: [
        "React.js",
        "JavaScript",
        "HTML",
        "CSS",
        "REST API",
        "Git",
        "GitHub",
        "OpenAPI",
        "Postman",
      ],

      features: [
        "Role-Based Authentication",
        "Dashboard",
        "Program Management",
        "Beneficiary Management",
        "Reports & Analytics",
        "Calendar Integration",
      ],

      github: "#",
      demo: "#",
    },

    {
      title: "AI CCTV Surveillance System",
      duration: "2026",
      status: "Academic Project",

      description:
        "Developed an AI-powered surveillance application capable of classifying CCTV videos as Normal or Suspicious using Deep Learning. The system integrates a React frontend with a Django backend and TensorFlow models.",

      technologies: [
        "React.js",
        "Python",
        "Django",
        "TensorFlow",
        "Keras",
        "VGG16",
        "LSTM",
        "PostgreSQL",
      ],

      features: [
        "Video Upload",
        "AI Prediction",
        "Suspicious Activity Detection",
        "Performance Metrics",
      ],

      github: "https://github.com/vasu-2000/cctv-main",
      demo: "#",
    },

    {
      title: "Global Explorer",
      duration: "2025",
      status: "Academic Project",

      description:
        "Built a full-stack travel agency website that enables users to browse destinations, search vehicles, book travel packages, and manage reservations through a responsive and user-friendly interface.",

      technologies: [
        "Angular",
        "TypeScript",
        "Java",
        "MySQL",
        "HTML",
        "CSS",
        "Bootstrap",
      ],

      features: [
        "Admin Dashboard",
        "User Registration",
        "Vehicle Booking",
        "Travel Packages",
        "Tourist Places",
      ],
      image: "/travel.png",

      
    },
  ];

  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>

      <div className="project-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <span className="status">{project.status}</span>

            <h3>{project.title}</h3>

            <h4>{project.duration}</h4>

            <p>{project.description}</p>

            <h5>Technologies</h5>

            <div className="tech-stack">
              {project.technologies.map((tech, i) => (
                <span key={i}>{tech}</span>
              ))}
            </div>

            <h5>Key Features</h5>

            <ul>
              {project.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>
            <img
  src={project.image}
  alt={project.title}
  className="project-image"
/>

            <div className="project-buttons">

  {project.github && (
    <a
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
    >
      GitHub
    </a>
  )}

  {project.demo && (
    <a
      href={project.demo}
      target="_blank"
      rel="noopener noreferrer"
    >
      Live Demo
    </a>
  )}

  {!project.github && !project.demo && (
    <span className="coming-soon">
      Project Available on Request
    </span>
  )}

</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;