import React from "react";

const Home = () => {
  const handleMouseOver = (e) => {
    e.currentTarget.style.transform = "scale(1.05)";
  };

  const handleMouseOut = (e) => {
    e.currentTarget.style.transform = "scale(1)";
  };

  return (
    <div style={styles.container}>
      
      <h1 style={styles.title}>Welcome to SkillPath AI 🚀</h1>

      <p style={styles.subtitle}>
        Your AI-powered platform to track skills, progress, and projects.
      </p>

      <div style={styles.cardContainer}>
        
        <div
          style={styles.card}
          onMouseOver={handleMouseOver}
          onMouseOut={handleMouseOut}
        >
          <h3>📊 Track Progress</h3>
          <p>Monitor your learning journey step-by-step.</p>
        </div>

        <div
          style={styles.card}
          onMouseOver={handleMouseOver}
          onMouseOut={handleMouseOut}
        >
          <h3>🗺️ Roadmaps</h3>
          <p>Follow structured paths to achieve your goals.</p>
        </div>

        <div
          style={styles.card}
          onMouseOver={handleMouseOver}
          onMouseOut={handleMouseOut}
        >
          <h3>💼 Projects</h3>
          <p>Build real-world projects and showcase your skills.</p>
        </div>

      </div>

    </div>
  );
};

const styles = {
  container: {
    padding: "50px",
    textAlign: "center",
    minHeight: "80vh",
    background: "linear-gradient(to right, #eef2ff, #f3e8ff)",
  },
  title: {
    fontSize: "36px",
    fontWeight: "bold",
    color: "#1f2937",
  },
  subtitle: {
    marginTop: "10px",
    color: "gray",
    fontSize: "16px",
  },
  cardContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "40px",
    flexWrap: "wrap",
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    width: "250px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    transition: "0.3s ease",
  },
};

export default Home;