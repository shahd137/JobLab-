import { useState } from "react";
import { NavLink } from "react-router-dom";
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="jh-header">
      <div className="jh-header-inner">
        <NavLink to="/" className="jh-logo"> Job<span>Lab</span> </NavLink>
       <button className="jh-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation menu" aria-expanded={menuOpen}>☰</button>
        <nav className={menuOpen ? "jh-nav jh-nav-open" : "jh-nav"}>
          <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/jobs" onClick={() => setMenuOpen(false)}> Find Jobs</NavLink>
          <NavLink to="/saved-jobs" onClick={() => setMenuOpen(false)}>Saved Jobs</NavLink>
          <NavLink to="/my-applications" onClick={() => setMenuOpen(false)}>My Applications</NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>
        </nav>
        <div className="jh-profile">JH</div>
      </div>
    </header>
  );
}
export default Header;
