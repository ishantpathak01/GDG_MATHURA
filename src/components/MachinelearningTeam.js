import React, { useEffect } from "react";
import { FaLinkedin } from "react-icons/fa";
import Footer from "./Footer";

function FullTeamPage() {
     useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const fullTeam = [
 
    // ➕ Add more extended team members below
    { name: "Updesh Singh", role: "Machine Learning", img: "/static/ProfilePictures/MLteam/Updesh ML team.jpg", linkedin: "" },
    { name: "Aayush Gaur", role: "Machine Learning", img: "/Static/ProfilePictures/MLTeam/Ayush_Gaur ML Team.png", linkedin: "" },
    { name: "Aakash Pratap Singh", role: "Machine Learning", img: "/Static/ProfilePictures/MLTeam/Aakash Pratap Singh.jpg", linkedin: "" },
  ];

  return (
    <>
      <section className="team-section">
        <h2 className="section-title">Our ML Team</h2>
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
