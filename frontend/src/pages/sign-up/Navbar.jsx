import "./Navbar.css";
import Logo from "../../assets/Logo.png"
import { Link } from "react-router-dom";
export default function Navbar() {
  return (
    <header className="top-navbar">
      <div className="brand-logo">
        <span className="brand-text">Vlog</span>
        <img src={Logo} className="brand-badge"/>
      </div>

      <nav className="nav-actions">
        <span className="nav-link">Search</span>
        <Link to="/login" className="nav-link">Login</Link>
        <Link to="/signup" className="nav-register-btn">Register</Link>
      </nav>
    </header>
  );
} 