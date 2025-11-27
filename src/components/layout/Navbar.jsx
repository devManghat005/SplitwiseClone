// src/components/layout/Navbar.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const { user, signOut } = useAuth();
  const location = useLocation();

  // Hide navbar on Auth pages
  if (location.pathname === "/signin" || location.pathname === "/signup") {
    return null;
  }

  return (
    <nav style={styles.nav}>
      <Link to="/home" style={styles.brand}>
        Splitwise Pro
      </Link>

      {user && (
        <div style={styles.userArea}>
          <img
            src={
              user?.user_metadata?.avatar_url ||
              "https://www.gravatar.com/avatar?d=mp"
            }
            alt="avatar"
            style={styles.avatar}
          />

          <span style={styles.name}>
            {user?.user_metadata?.full_name || "User"}
          </span>

          <button onClick={signOut} style={styles.logoutBtn}>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}

// -----------------------------------------
// Styles
// -----------------------------------------

const styles = {
  nav: {
    width: "100%",
    height: "60px",
    background: "#ffffff",
    borderBottom: "1px solid #e5e5e5",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 1.5rem",
    position: "sticky",
    top: 0,
    zIndex: 10,
  },

  brand: {
    fontSize: "1.25rem",
    fontWeight: 600,
    textDecoration: "none",
    color: "#333",
  },

  userArea: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  },

  avatar: {
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "1px solid #ccc",
  },

  name: {
    fontSize: "0.95rem",
    fontWeight: 500,
  },

  logoutBtn: {
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "6px 12px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "0.85rem",
  },
};
