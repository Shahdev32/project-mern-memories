import React from "react";

const Navbar = () => {
  return (
    <div
      style={{
        padding: "15px 20px",
        background: "linear-gradient(90deg, #1f1f1f, #333)",
        color: "#fff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <h2
        style={{
          margin: 0,
          fontSize: "24px",
          letterSpacing: "1px",
          fontWeight: "600",
          textAlign: "center",
        }}
      >
        📸 Memories App
      </h2>
    </div>
  );
};

export default Navbar;
