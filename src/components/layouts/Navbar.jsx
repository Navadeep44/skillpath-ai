import React from "react";
import logo from "../../assets/logo.png";

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
  <img src={logo} alt="logo" style={{ height: "40px" }} />
  <h2>SkillPath AI</h2>
</div>

      <ul style={styles.menu}>
        <li>Dashboard</li>
        <li>Roadmap</li>
        <li>Progress</li>
        <li>Projects</li>
        <li>Resources</li>
      </ul>

      <div>
        <button style={styles.btn}>Login</button>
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
  btn: {
    padding: "8px 15px",
    backgroundColor: "#4CAF50",
    border: "none",
    color: "#fff",
    cursor: "pointer",
  },
};

export default Navbar;