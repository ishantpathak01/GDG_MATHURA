import React from "react";

function Footer() {
  return (
    <footer className="google-footer">
      <div className="footer-top">
        <img src="/static/Logo/gdg logo.svg" alt="GDG Logo" className="footer-logo" />
        <div className="social-icons">
          <a href="https://www.instagram.com/gdgglau/"><img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" alt="Instagram" /></a>
          <a href="https://x.com/GdgGlau"><img src="static/logo/logos.png" alt="Twitter (X)" /></a>
          <a href="https://www.linkedin.com/company/gdg-glau/posts/?feedView=all"><img src="https://cdn-icons-png.flaticon.com/512/3536/3536569.png" alt="LinkedIn" /></a>
        </div>
      </div>

      <div className="footer-bottom">
        © 2025 <span className="gdg-text">GDG Mathura</span> | Built with ❤️ by <span className="google-text">Google Developers</span>
      </div>
    </footer>
  );
}

export default Footer;
