import React from "react";
import { FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";

function TeamSection() {
  const team = [
    { 
      name: "Shubhang Dixit", 
      role: "GDGoC Organizer", 
      img: "/static/Logo/shubhang_dixit.webp",
      linkedin: "https://www.linkedin.com/in/shubhang-dixit/" 
    },
    { 
      name: "Ritee", 
      role: "Vice President/PR team Lead", 
      img: "/static/Logo/ritee_ravi.webp",
      linkedin: "https://www.linkedin.com/in/ritee-/" 
    },
    { 
      name: "Mohammad Almas", 
      role: "Vice President", 
      img: "/static/Logo/mohammad_almas_mq5KKGT.webp",
      linkedin: "https://www.linkedin.com/in/mohammad-almas1/" 
    },
    { 
      name: "Suryansh Agarwal", 
      role: "General Secretary/Data Team lead", 
      img: "/static/Logo/suryansh_agarwal_QHWAKuW.webp",
      linkedin: "https://www.linkedin.com/in/suryansh-agarwal-b55232289/" 
    },
    { 
      name: "Rupam Ganguly", 
      role: "Machine Learning Lead", 
      img: "/static/Logo/rupam_ganguly_iBpF6Bd.webp",
      linkedin: "https://www.linkedin.com/in/rupam-ganguly-88329328b/" 
    },
    { 
      name: "Shubh Sachar", 
      role: "Design Lead", 
      img: "/static/Logo/shubh_sachar.webp",
      linkedin: "https://www.linkedin.com/in/shubh-sachar-baa332292/" 
    },
    { 
      name: "Nikhil Chauhan", 
      role: "Android Team Lead", 
      img: "/static/Logo/nikhil_chauhan_JG42kjL.webp",
      linkedin: "https://www.linkedin.com/in/niikhilchauhann/" 
    },
    { 
      name: "Saksham Kushwah", 
      role: "Open Source Lead", 
      img: "/static/Logo/saksham_kushwaha_yn5Hfcd.webp",
      linkedin: "https://www.linkedin.com/in/sakshamkushwaha/" 
    },
  ];

  return (
    <section className="team-section" aria-label="Our Team">
      <h2 className="section-title">Our Team</h2>
      <div className="team-container">
        {team.map((member, index) => (
          <div className="team-card" key={index}>
            <img src={member.img} alt={member.name} className="team-img align-middle" />
            <h3>{member.name}</h3>
            <p className="team-role">{member.role}</p>

            <div className="team-buttons">
              {/* LinkedIn Button */}
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="linkedin-btn"
              >
                <FaLinkedin className="linkedin-icon" /> LinkedIn
              </a>

              {/* Conditional Our Team Button */}
              {member.name !== "Shubhang Dixit" && member.name !== "Mohammad Almas" &&  (
                member.name === "Saksham Kushwah" ? (
                  <Link to="/teams/opensource" className="ourteam-btn">Our Team</Link>
                ) : member.name === "Nikhil Chauhan" ? (
                  <Link to="/teams/androidteam" className="ourteam-btn">Our Team</Link>
                ) : member.name === "Shubh Sachar" ? (
                  <Link to="/teams/designteam" className="ourteam-btn">Our Team</Link>
                ) : member.name === "Rupam Ganguly" ? (
                  <Link to="/teams/machinelearningteam" className="ourteam-btn">Our Team</Link>
                ) : member.name === "Ritee" ? (
                  <Link to="/teams/prteam" className="ourteam-btn">Our Team</Link>
                ) : member.name === "Suryansh Agarwal" ? (
                  <Link to="/teams/datateam" className="ourteam-btn">Our Team</Link>
                ) : (
                  <Link to="/teams" className="ourteam-btn">Our Team</Link>
                )
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TeamSection;
