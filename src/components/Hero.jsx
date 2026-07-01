import "../css/hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-left">

        <h3>Hello I'm</h3>

        <h1>Vaishnavi vasu</h1>

        <h2>React Developer</h2>


        <p>
          Building responsive and user-friendly web applications with React.js and modern web technologies.
        </p>

<a
  href="/resume.pdf"
  download
  className="resume-btn"
>
  Download Resume
</a>
      </div>
      <div className="hero-right">
  <img src="/profile.jpeg" alt="Vaishnavi Vasu" />
</div>

    </section>
  );
}

export default Hero;