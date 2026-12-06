import "./Navbar.css";
import { Link } from "react-router-dom";
import Logo from "../../assets/Logo.png"
export default function Navbar() {
  return (
    <header className="top-navbar">
      <div className="brand-logo">
        <span className="brand-text">Vlog</span>
        <img src={Logo} className="brand-badge"/>
      </div>

      <nav className="nav-actions">
        <span className="nav-link">Search</span>
        <Link to="/login" className="nav-login-btn">Login</Link>
        <Link to="/signup" className="nav-link">Register</Link>
      </nav>
    </header>
  );
} 