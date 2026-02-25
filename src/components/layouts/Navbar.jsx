import React from "react";
import logo from "../../assets/logo.png";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <img src={logo} alt="logo" style={{ height: "40px" }} />
        <h2>SkillPath AI</h2>
      </div>

      {/* Menu */}
      <ul style={styles.menu}>
        <li><Link to="/" style={styles.link}>Dashboard</Link></li>
        <li><Link to="/roadmap" style={styles.link}>Roadmap</Link></li>
        <li><Link to="/progress" style={styles.link}>Progress</Link></li>
        <li><Link to="/projects" style={styles.link}>Projects</Link></li>
        <li><Link to="/resources" style={styles.link}>Resources</Link></li>
      </ul>

      {/* Button */}
      <div>
        <Link to="/login">
          <button style={styles.btn}>Login</button>
        </Link>
      </div>

    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 50px",
    background: "#111",
    color: "#fff",
    width: "100%",
  },
  menu: {
    display: "flex",
    gap: "20px",
    listStyle: "none",
  },
  link: {
    color: "#fff",
    textDecoration: "none",
  },
  btn: {
    padding: "8px 15px",
    backgroundColor: "#4CAF50",
    border: "none",
    color: "#fff",
    cursor: "pointer",
  },
};

export default Navbar;