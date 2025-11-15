import React from "react";
import "./App.css";

function App() {
  return (
    <div>
      {/* NAVBAR */}
      <header className="nav">
        <div className="nav-left">
          <span className="logo">Tom Dempsey</span>
        </div>
        <nav className="nav-right">
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* HERO / HOME SECTION */}
      <section id="home" className="section hero">
        <div className="hero-content">
          <h1>Front-End Developer & Student-Athlete</h1>
          <p>
            This is a placeholder portfolio site to showcase my projects from
            the Web Development Bootcamp. Content and projects will be added
            here later.
          </p>
          <button className="primary-btn">View My Work</button>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="section">
        <h2>Projects</h2>
        <p className="section-intro">
          Below are some placeholder projects. These will be replaced with real
          apps (shopping cart, restaurant review, etc.) later.
        </p>

        <div className="cards">
          <div className="card">
            <h3>Shopping Cart App</h3>
            <p>
              React app featuring product listing, shopping cart, and Facebook
              login checkout flow. (Placeholder description)
            </p>
            <div className="card-links">
              <a href="#!" className="link">
                Live Demo (coming soon)
              </a>
              <a href="#!" className="link">
                GitHub (coming soon)
              </a>
            </div>
          </div>

          <div className="card">
            <h3>Restaurant Review API</h3>
            <p>
              ASP.NET Core API for managing restaurants and reviews. This will be
              linked to a mobile or web frontend in future modules.
            </p>
            <div className="card-links">
              <a href="#!" className="link">
                Live Demo (coming soon)
              </a>
              <a href="#!" className="link">
                GitHub (coming soon)
              </a>
            </div>
          </div>

          <div className="card">
            <h3>Portfolio Website</h3>
            <p>
              This very site! A React-based portfolio shell that will be expanded
              with real content by the end of Module 6.
            </p>
            <div className="card-links">
              <a href="#!" className="link">
                Live Demo (this page)
              </a>
              <a href="#!" className="link">
                GitHub (coming soon)
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="section section-alt">
        <h2>About Me</h2>
        <p>
          I am a student at Westcliff University and an international student
          from Australia. This section will eventually include a proper bio,
          skills, and a short story about my journey as a developer and
          athlete.
        </p>
        <p>
          For now, this is placeholder text to show the layout of the portfolio
          shell as required by the assignment.
        </p>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="section">
        <h2>Contact</h2>
        <p className="section-intro">
          This is a placeholder contact form. It doesn&apos;t submit anywhere
          yet, but shows where a real form will live later.
        </p>

        <form className="contact-form">
          <div className="form-row">
            <label>Name</label>
            <input type="text" placeholder="Your name" />
          </div>
          <div className="form-row">
            <label>Email</label>
            <input type="email" placeholder="your@email.com" />
          </div>
          <div className="form-row">
            <label>Message</label>
            <textarea rows="4" placeholder="Tell me about your project..." />
          </div>
          <button type="submit" className="primary-btn">
            Send Message (placeholder)
          </button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Tom Dempsey. Portfolio shell for M5.</p>
      </footer>
    </div>
  );
}

export default App;
