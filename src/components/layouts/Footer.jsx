import React from "react";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <p>© 2026 SkillPath AI.  All rights reserved.</p>

      <div style={styles.links}>
        <span>About</span>
        <span>Contact</span>
        <span>Privacy</span>
      </div>
    </footer>
  );
};

const styles = {
footer: {
  padding: "20px",
  background: "#111",
  color: "#fff",
  textAlign: "center",
  width: "100%",
},
  links: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "10px",
  },
};

export default Footer;
