// src/components/Home.jsx
import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <section className="home" id="home">
      <div className="home-content">
        <h1 className="typewriter">
          Hi, I'm <span className="name">Kelvin Wainaina</span>
        </h1>
        <h2 className="fade-in">I create <strong>modern</strong> & <strong>responsive</strong> websites</h2>
        <p className="fade-in delay">
          I'm a <strong>Web Developer</strong> based in <strong>Nairobi City</strong> with a Bachelor of Science degree in <strong>Information Technology</strong>. 
          I help businesses and individuals build custom websites that stand out and work smoothly.
        </p>
        <a href="#contact" className="btn">Let’s Work Together</a>
      </div>
    </section>
  );
};

export default Home;
