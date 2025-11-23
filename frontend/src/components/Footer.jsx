import React from "react";

const Footer = () => {
  return (
    <footer style={{
      background: "#111",
      color: "#fff",
      textAlign: "center",
      padding: "15px 10px",
      fontSize: "14px"
    }}>
      <p>© {new Date().getFullYear()} Elite Edge Fitness | Designed by Raghav</p>
    </footer>
  );
};

export default Footer;
