import React, { useEffect } from "react";
import { FaLinkedin } from "react-icons/fa";
import Footer from "./Footer";

function FullTeamPage() {
     useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const fullTeam = [
 
    // ➕ Add more extended team members below
    { name: "Siddhika", role: "Data Team", img: "/static/ProfilePictures/DataTeam/siddhika data team.jpg", linkedin: "" },
    { name: "Unnati Agarwal", role: "Data Team", img: "/static/ProfilePictures/DataTeam/Unnati Data team.jpg", linkedin: "" },
    { name: "Nandini Raj Shrivastav", role: "Data Team", img: "/static/ProfilePictures/DataTeam/Nandini Raj shrivastav.jpg", linkedin: "" },
     { name: "Harshit Dixit", role: "Data Team", img: "/Static/ProfilePictures/DataTeam/Harshit Dixit Data Team.jpg", linkedin: "" },
  ];

  return (
    <>
      <section className="team-section">
        <h2 className="section-title">Our Data Team</h2>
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
