// src/components/About.jsx
import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-content">
        <h2 className="typewriter-title">About Me</h2>
        <p className="fade-in">
          I'm <strong>Kelvin Wainaina Nyokabi</strong>, a passionate <strong>Web Developer</strong> based in <strong>Nairobi City</strong>, Kenya.
        </p>
        <p className="fade-in delay1">
          I hold a <strong>Bachelor of Science degree in Information Technology</strong>, and I specialize in building websites that are
          not only beautiful but also fast, functional, and user-friendly.
        </p>
        <p className="fade-in delay2">
          I have <strong>very good skills in web development</strong> and I’m focused on starting a business that helps businesses and individuals
          get custom websites built with care and precision — from landing pages to e-commerce.
        </p>
        <p className="fade-in delay3">
          Instead of seeking permanent employment, my mission is to <strong>build digital experiences for clients</strong> that help them grow
          and stand out in a crowded online space.
        </p>
        <p className="fade-in delay4 contact-info">
          📞 <strong>Phone:</strong> 0740389857 &nbsp; | &nbsp; 📧 <strong>Email:</strong> kelnyokabi@gmail.com
        </p>
      </div>
    </section>
  );
};

export default About;
