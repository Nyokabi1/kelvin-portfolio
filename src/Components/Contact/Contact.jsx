// src/components/Contact.jsx
import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <h2 className="typewriter-title">Get in Touch</h2>
      <p className="fade-in">
        I'm always open to discussing <strong>new projects</strong>, 
        creative ideas, or <strong>collaboration opportunities</strong>. Let's connect!
      </p>

      <div className="contact-info fade-in delay1">
        <p><strong>📞 Phone:</strong> 0740389857</p>
        <p><strong>📧 Email:</strong> <a href="mailto:kelnyokabi@gmail.com">kelnyokabi@gmail.com</a></p>
      </div>

      <form className="contact-form fade-in delay2">
        <input type="text" name="name" placeholder="Your Name" required />
        <input type="email" name="email" placeholder="Your Email" required />
        <textarea name="message" rows="5" placeholder="Your Message..." required></textarea>
        <button type="submit" className="btn">Send Message</button>
      </form>
    </section>
  );
};

export default Contact;
