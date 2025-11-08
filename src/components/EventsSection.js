import React from "react";

function EventsSection() {
  const events = [
    { title: "OpenX: Dive into Open Source", desc: "OpenX workshop that introduced students to the power of contributing to open source development.", img: "/static/Logo/open x.webp" },
    { title: "Incept'25", desc: "A specialization-focused session for first-year students exploring multiple tech domains.", img: "/static/Logo/incept.webp" },
    { title: "Info Session", desc: "Introduction to GDG On Campus community, mission, and upcoming learning opportunities.", img: "/static/Logo/Info session.webp" },
    { title: "IntrusionX 48-Hour Cybersecurity Hackathon", desc: "A 24-hour cybersecurity hackathon tackling real-world security challenges.", img: "/static/Logo/intrusion.webp" },
    { title: "Build With AI", desc: "Workshop on AI and Google Cloud technologies through Arcade Skill Up program.", img: "/static/Logo/arcade.webp" },
    { title: "Flutter Fest On Campus", desc: "A month-long Flutter celebration for beginners and pros alike.", img: "/static/Logo/flutter fest.webp" },
    { title: "Cloud Session", desc: "Exploring Google Cloud infrastructure and fundamentals.", img: "/static/Logo/PUNERVA SINGH (2)_WkOloVo.webp" },
    { title: "Design Day", desc: "Session on UI/UX design, prototyping, and creative collaboration.", img: "/static/Logo/PUNERVA SINGH_gNfrtmW.webp" },
  ];

  return (
    <section className="events-section" id="events">
      <h2 className="section-title">Past Events</h2>
      <div className="events-container">
        {events.map((event, index) => (
          <div className="event-card" key={index}>
            <img src={event.img} alt={event.title} />
            <div className="event-content">
              <h3>{event.title}</h3>
              <p>{event.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default EventsSection;
