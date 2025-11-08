import React, { useEffect } from "react";

import { FaLinkedin } from "react-icons/fa";
import Footer from "./Footer";

function FullTeamPage() {
    useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const fullTeam = [
 
    // ➕ Add more extended team members below
    { name: "Payal Agrawal", role: "Design Team", img: "/static/ProfilePictures/DesignTeam/payal agrawal design team.png", linkedin: "" },
    { name: "Yuvraj Tyagi", role: "Design Team", img: "/static/ProfilePictures/DesignTeam/Yuvraj tyagi Design Team.jpg", linkedin: "" },
    { name: "Anamika Kumari", role: "Design Team", img: "/static/ProfilePictures/DesignTeam/Anamika Kumari Design Team.jpg", linkedin: "" },
    { name: "Arpit", role: "Design Team", img: "/Static/ProfilePictures/DesignTeam/Arpit Design Team.jpg", linkedin: "" },
    { name: "Rishabh Chaudhary", role: "Design Team", img: "/Static/ProfilePictures/DesignTeam/Risabh Choudhry Design Team.jpg", linkedin: "" }, 
  ]

  return (
    <>
      <section className="team-section">
        <h2 className="section-title">Our Design Team</h2>
        <div className="team-container">
          {fullTeam.map((member, index) => (
            <div className="team-card" key={index}>
              <img src={member.img} alt={member.name} className="team-img" />
              <h3>{member.name}</h3>
              <p className="team-role">{member.role}</p>

              <div className="team-buttons">
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="linkedin-btn"
                >
                  <FaLinkedin className="linkedin-icon" /> LinkedIn
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}

export default FullTeamPage;
