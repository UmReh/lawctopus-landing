import "./Footer.css";
import logo from "../../assets/Lawctopus-logo.webp";
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">

        <img
          src={logo}
          alt="Lawctopus Logo"
          className="footer-logo"
        />

        <p className="footer-tagline">
          The Home of Legal Careers
        </p>

        <a
          href="mailto:support@lawctopus.com"
          className="footer-email"
        >
          support@lawctopus.com
        </a>

        <p className="footer-copy">
          © 2026 Lawctopus. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;