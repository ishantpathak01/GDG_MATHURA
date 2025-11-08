import React from "react";

function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="info-card red">
        <h2>Who are we?</h2>
        <p>Welcome to GDG Mathura! We are a vibrant and inclusive community of students passionate about technology, innovation, and collaboration.</p>
      </div>

      <div className="info-card blue">
        <h2>Our Mission</h2>
        <p>Our mission is to create a thriving environment where beginners and experienced developers come together to learn, build, and grow.</p>
      </div>

      <div className="info-card green">
        <h2>What We Do</h2>
        <p>We conduct workshops, events, hands-on projects, and tech meetups led by industry professionals and student leaders.</p>
      </div>

      <div className="info-card yellow">
        <h2>Join Us</h2>
        <p>Be part of our journey to build meaningful tech solutions and grow your network within the global developer community.</p>
      </div>
    </section>
  );
}

export default AboutSection;
