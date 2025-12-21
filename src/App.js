import React from "react";
import "./App.css";

function App() {
  return (
    <div>
      {/* NAVBAR */}
      <header className="nav">
        <div className="nav-inner">
          <div className="nav-left">
            <span className="logo">Tom Dempsey</span>
          </div>
          <nav className="nav-right">
            <a href="#home">Home</a>
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* HERO / HOME SECTION */}
      <section id="home" className="section hero">
        <div className="container">
          <div className="hero-content">
            <h1>Front-End Developer • Student-Athlete</h1>
            <p>
              I build clean, responsive web experiences with a focus on usability,
              performance, and modern front-end best practices. Currently studying
              at Westcliff University and balancing development with competitive
              volleyball.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-btn">
                View Projects
              </a>
              <a href="#contact" className="primary-btn secondary-btn">
                Contact Me
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="section">
        <div className="container">
          <div className="section-header">
            <h2>Projects</h2>
            <p className="section-intro">
              A selection of recent work across React and ASP.NET Core—focused on
              real-world patterns like authentication, CRUD operations, API design,
              and clean UI structure.
            </p>
          </div>

          <div className="cards">
            <div className="card">
              <h3>Shopping Cart App (React)</h3>
              <p>
                A React e-commerce flow featuring product browsing and cart
                management. Built to practice component architecture, state
                management, and UI consistency.
              </p>
              <div className="card-links">
                <a href="#!" className="link">
                  Live Demo (coming soon)
                </a>
                <a
                  href="https://github.com/tomdempsey11/m5-lab-assignment"
                  className="link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>

            <div className="card">
              <h3>Restaurant Review API (ASP.NET Core)</h3>
              <p>
                A RESTful API that supports restaurant and review management with
                structured endpoints, validation, and a service-layer approach.
                Designed to be paired with a front-end or mobile client.
              </p>
              <div className="card-links">
                <a href="#!" className="link">
                  Live Demo (coming soon)
                </a>
                <a
                  href="https://github.com/tomdempsey11/restaurant-review-app"
                  className="link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>

            <div className="card">
              <h3>Portfolio Website (React)</h3>
              <p>
                A responsive personal portfolio designed to present projects,
                technical skills, and background in a clean, recruiter-friendly
                format.
              </p>
              <div className="card-links">
                <a href="#home" className="link">
                  Live Site (this page)
                </a>
                <a
                  href="https://github.com/tomdempsey11/portfolio-site"
                  className="link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <h2>About</h2>
          </div>

          <div className="text-block">
            <p>
              I’m Tom Dempsey, a front-end developer and student at Westcliff
              University. I’m an Australian international student currently based
              in the United States, and I’m passionate about building modern web
              applications that feel polished, intuitive, and fast.
            </p>
            <p>
              My background combines software development with high-performance
              athletics, which has shaped how I work: disciplined execution, clear
              communication, and consistent improvement. I enjoy turning ideas into
              clean user interfaces, connecting front-ends to APIs, and shipping
              projects end-to-end.
            </p>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="section">
        <div className="container">
          <div className="section-header">
            <h2>Skills</h2>
            <p className="section-intro">
              Tools and technologies I use to design, build, and ship web projects.
            </p>
          </div>

          <div className="cards">
            <div className="card">
              <h3>Front-End</h3>
              <p>
                React, JavaScript, HTML5, CSS3, responsive layout, component-based
                UI, basic accessibility and performance best practices.
              </p>
            </div>

            <div className="card">
              <h3>Back-End / APIs</h3>
              <p>
                ASP.NET Core Web API, REST principles, CRUD operations, validation,
                authentication fundamentals, and working with client-server
                architecture.
              </p>
            </div>

            <div className="card">
              <h3>Workflow</h3>
              <p>
                Git & GitHub, debugging, clean project structure, documentation,
                and iterative development using feedback and testing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="section">
        <div className="container">
          <div className="section-header">
            <h2>Contact</h2>
            <p className="section-intro">
              Want to collaborate or have a question about my work? Send a message
              below and I’ll get back to you.
            </p>
          </div>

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
              <textarea rows="4" placeholder="Tell me what you’re working on..." />
            </div>

            <button type="submit" className="primary-btn">
              Send Message
            </button>

            <p className="contact-note">
              Note: This form is currently UI-only. If you’d prefer, contact me
              via GitHub using the links above.
            </p>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} Tom Dempsey.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
