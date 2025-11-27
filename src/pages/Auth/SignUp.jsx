// src/pages/Auth/SignUp.jsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function SignUp() {
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // -------------------------
  // Handle sign up
  // -------------------------
  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg("");

    const { error } = await signUp(email, password, { full_name: fullName });

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    // After sign up, users must verify email before login
    navigate("/signin");
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Create an Account</h1>
        <p style={styles.subtitle}>Sign up to get started</p>

        {errorMsg && <p style={styles.error}>{errorMsg}</p>}

        <form onSubmit={handleSubmit} style={{ width: "100%" }}>
          <input
            type="text"
            placeholder="Full name"
            style={styles.input}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email"
            style={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            style={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" style={styles.submitBtn}>
            Sign Up
          </button>
        </form>

        <p style={styles.linkText}>
          Already have an account? <Link to="/signin">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

// --------------------------------------------
// Styles (same style system as SignIn.jsx)
// --------------------------------------------
const styles = {
  container: {
    minHeight: "100vh",
    background: "#f7f7f7",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  },

  card: {
    width: "100%",
    maxWidth: "400px",
    background: "#ffffff",
    padding: "2rem",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    textAlign: "center",
  },

  title: {
    marginBottom: "0.5rem",
    fontSize: "1.8rem",
    fontWeight: "600",
  },

  subtitle: {
    marginBottom: "1.5rem",
    color: "#555",
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "1rem",
  },

  submitBtn: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "#4F46E5",
    color: "white",
    cursor: "pointer",
    fontSize: "1rem",
    marginTop: "5px",
  },

  linkText: {
    marginTop: "1rem",
    fontSize: "0.9rem",
  },

  error: {
    color: "red",
    marginBottom: "1rem",
  },
};
