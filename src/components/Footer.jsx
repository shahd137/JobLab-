import { Link } from "react-router-dom";
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div>
          <Link to="/" className="logo footer-logo">
            Job<span>Lab</span>
          </Link>
          <p>
            Connecting talented people with exciting career opportunities.
          </p>
        </div>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/jobs">Jobs</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </div>
      <div className="footer-bottom">
        © 2026 JobLab. All rights reserved.
      </div>
    </footer>
  );
}
export default Footer;