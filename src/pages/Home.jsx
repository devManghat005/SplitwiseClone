// src/pages/Home.jsx
import React from "react";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { user } = useAuth();

  return (
    <div style={styles.container}>
      {/* Title Section */}
      <header style={styles.header}>
        <h1 style={styles.title}>Welcome back, {user?.user_metadata?.full_name || "User"} 👋</h1>
        <p style={styles.subtitle}>Here's a quick look at your finances and activity</p>
      </header>

      {/* Cards Section */}
      <section style={styles.cards}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Total You Owe</h3>
          <p style={styles.amount}>$0.00</p>
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Total Owed to You</h3>
          <p style={styles.amount}>$0.00</p>
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Your Groups</h3>
          <p style={styles.smallText}>No groups yet</p>
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Recent Activity</h3>
          <p style={styles.smallText}>Nothing to show yet</p>
        </div>
      </section>
    </div>
  );
}

// --------------------------------------------
// Styles (dashboard-level clean)
// --------------------------------------------

const styles = {
  container: {
    padding: "2rem",
    background: "#f7f7f7",
    minHeight: "100vh",
  },

  header: {
    marginBottom: "2rem",
  },

  title: {
    fontSize: "2rem",
    fontWeight: 600,
    marginBottom: "0.3rem",
  },

  subtitle: {
    color: "#555",
  },

  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "1.5rem",
  },

  card: {
    background: "#fff",
    borderRadius: "12px",
    padding: "1.5rem",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
  },

  cardTitle: {
    fontSize: "1.1rem",
    fontWeight: 500,
    marginBottom: "0.75rem",
  },

  amount: {
    fontSize: "1.8rem",
    fontWeight: "700",
    color: "#4F46E5",
  },

  smallText: {
    color: "#666",
  },
};
