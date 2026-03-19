import React from 'react';
import './Profile.css'; 

const Portfolio = () => {
  return (
    <div className="portfolio-container">
      <header>
        <div className="logo">Aries Montales | Dev</div>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">Identity</a>
          <a href="#skills">Stack</a>
          <a href="#project">Works</a>
          <a href="#reflection">Insights</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="image-container">
          <img src="./image.png" alt="Aries Montales" className="profile-image" />
        </div>
        <div className="content">
          <h1>I'm Aries Montales</h1>
          <div className="typewriter">A dreaming <span>Software Developer</span></div>
          <p>Transforming imaginative concepts into functional, high-performance code.</p>
        </div>
      </section>

      {/* About Section */}
      <section id="about">
        <h2>The Vision</h2>
        <p>
          I am a forward-thinking technologist dedicated to the craft of software creation. 
          While I started with the basics of computing, I quickly discovered that my 
          ambition lies in building the digital structures that power our modern world. 
          I focus on bridging the gap between abstract ideas and concrete, scalable solutions.
          <br /><br />
          My mission is to create software that feels as good as it functions. I spend my 
          time refining my logic, exploring modular design patterns, and chasing the 
          "aha!" moment that comes with solving a complex architectural puzzle.
        </p>
      </section>

      {/* Skills Section */}
      <section id="skills">
        <h2>Technical Arsenal</h2>
        <ul>
          <li>Modern Web Engineering (React, JavaScript, CSS Grid/Flexbox)</li>
          <li>Database Architecture & Management (MySQL, PHP)</li>
          <li>System Design & Component Logic</li>
          <li>Optimization & Creative Problem Solving</li>
        </ul>
      </section>

      {/* Projects Section */}
      <section id="project">
        <h2>Selected Works</h2>
        <ul>
          <li><strong>Digital Identity Hub:</strong> A custom-built React environment designed to showcase professional growth and technical proficiency.</li>
          <li><strong>System Stress Analyzer:</strong> Implemented rigorous testing protocols to ensure application stability under heavy user loads.</li>
          <li><strong>Dynamic Data Visualizer:</strong> A project focused on fetching live information and presenting it through a clean, responsive interface.</li>
          <li><strong>Logic Simulations:</strong> Developed visual models to represent complex backend workflows and user-to-server interactions.</li>
        </ul>
      </section>

      {/* Reflection Section */}
      <section id="reflection">
        <h2>Developer Insights</h2>
        
        <h3>a. Why these specific technologies?</h3>
        <p>I gravitate toward React and modern web stacks because they provide the flexibility needed to turn a dream into a responsive reality quickly.</p>
        
        <h3>b. What came naturally during development?</h3>
        <p>Designing the flow of the user interface and conceptualizing how components interact felt like the most organic part of the process.</p>

        <h3>c. What pushed your limits?</h3>
        <p>The biggest challenge was transitioning from a student mindset to a developer mindset—learning to prioritize clean, maintainable code over just "making it work."</p>

        <h3>d. What's next on your learning path?</h3>
        <p>I am deeply interested in exploring Cloud Architecture and AI integration to add more "intelligence" to the applications I build.</p>

        <h3>e. What is your ultimate goal as a developer?</h3>
        <p>I dream of building tools that simplify life for others, whether through streamlined productivity apps or innovative platforms that connect people globally.</p>
      </section>

      <footer>
        <p>© 2026 • Aries Montales • Dreaming in Code</p>
      </footer>
    </div>
  );
};

export default Portfolio;