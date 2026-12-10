import './App.css';

function App() {
  return (
      <main className="app">
        <nav className="navbar">
          <a href="#" className="logo">Ali.</a>

          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <section className="hero" id="home">
          <p className="intro">Hello, I'm</p>
          <h1>Ali Al-Ali</h1>
          <h2>Full-Stack Web Developer</h2>
          <p className="description">
            I build modern web applications using Laravel, React and modern web technologies.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn primary">View Projects</a>
            <a href="#contact" className="btn secondary">Contact Me</a>
          </div>
        </section>
      </main>
  );
}

export default App;