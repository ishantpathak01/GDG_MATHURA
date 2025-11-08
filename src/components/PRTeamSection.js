import React, { useEffect } from "react";
import { FaLinkedin } from "react-icons/fa";
import Footer from "./Footer";

function FullTeamPage() {
     useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const fullTeam = [
 
    
    { name: "Anshika", role: "PR Team", img: "/static/ProfilePictures/PRTeam/Anshika Pr Team.jpg", linkedin: "" },
    { name: "Prakhar Bajpai", role: "PR Team", img: "/static/ProfilePictures/PRTeam/Prakhar bajpai pr team.jpg", linkedin: "" },
    { name: "Ayushman Rai", role: "PR Team", img: "/Static/ProfilePictures/PRTeam/Ayushman Rai ContentPr team.jpg", linkedin: "" },
  ];

  return (
    <>
      <section className="team-section">
        <h2 className="section-title">Our PR Team</h2>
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
