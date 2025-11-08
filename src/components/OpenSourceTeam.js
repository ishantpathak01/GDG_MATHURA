import React, { useEffect } from "react";
import { FaLinkedin } from "react-icons/fa";
import Footer from "./Footer";

function FullTeamPage() {
   useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const fullTeam = [
 
    // ➕ Add more extended team members below
    { name: "Ishant Pathak", role: "Open Source", img: "/static/ProfilePictures/openSourceTeam/ishant open saurce.png", linkedin: "192.168.10.62" },
    { name: "Divyansh Varshney", role: "Open Source", img: "/static/ProfilePictures/openSourceTeam/Divyansh Varshney Open Source Team .png", linkedin: "" },
    { name: "Shivanshu Sharma", role: "Open Source", img: "/static/ProfilePictures/OpenSourceTeam/Shivanshu sharma Open Source.jpg", linkedin: "" },
      { name: "Arpita Patra", role: "Open Source", img: "/static/ProfilePictures/OpenSourceTeam/Arpita patra open saurce .jpg", linkedin: "" },
      { name: "Akshit", role: "Open Source", img: "/static/ProfilePictures/OpenSourceTeam/Akshit Open Source Team.jpg", linkedin: "" },
       { name: "Pushkar Singhal", role: "Open Source", img: "/Static/ProfilePictures/OpenSourceTeam/Pushkar Open Source.jpg", linkedin: "" },
  ];

  return (
    <>
      <section className="team-section">
        <h2 className="section-title">Our Open Source Team</h2>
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
