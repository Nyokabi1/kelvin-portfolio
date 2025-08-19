// src/components/Portfolio.jsx
import React from 'react';
import './Portfolio.css';

const projects = [
  {
    title: "Business Website",
    description: "A modern and responsive business site with contact form and services section.",
    tech: "HTML, CSS, JavaScript, React",
    link: "#"
  },
  {
    title: "E-Commerce Platform",
    description: "An online shop with cart, product filtering, and payment integration.",
    tech: "React, Firebase, Stripe",
    link: "#"
  },
  {
    title: "Portfolio Website",
    description: "A personal developer portfolio with animations and responsive layout.",
    tech: "React, Framer Motion",
    link: "#"
  }
];

const Portfolio = () => {
  return (
    <section className="portfolio" id="portfolio">
      <h2 className="typewriter-title">My Work</h2>
      <div className="portfolio-grid">
        {projects.map((project, index) => (
          <div className={`portfolio-card fade-in delay${index}`} key={index}>
            <h3><strong>{project.title}</strong></h3>
            <p>{project.description}</p>
            <p><strong>Tech Used:</strong> {project.tech}</p>
            <a href={project.link} className="btn" target="_blank" rel="noopener noreferrer">View Project</a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
