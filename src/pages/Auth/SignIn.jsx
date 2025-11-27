// src/pages/Auth/SignIn.jsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function SignIn() {
  const { signInWithGoogle, signIn } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // -------------------------
  // Email/Password login
  // -------------------------
  async function handleEmailLogin(e) {
    e.preventDefault();
    setErrorMsg("");

    const { error } = await signIn(email, password);
    if (error) {
      setErrorMsg(error.message);
      return;
    }

    navigate("/home");
  }

  // -------------------------
  // Google sign-in
  // -------------------------
  async function handleGoogle() {
    const { error } = await signInWithGoogle();
    if (error) setErrorMsg(error.message);
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <h1 style={styles.title}>Welcome Back</h1>
        <p style={styles.subtitle}>Sign in to your Splitwise Pro account</p>

        {errorMsg && <p style={styles.error}>{errorMsg}</p>}

        {/* Google Sign-in */}
        <button onClick={handleGoogle} style={styles.googleBtn}>
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
            alt="Google Logo"
            style={{ width: "20px", marginRight: "10px" }}
          />
          Continue with Google
        </button>

        <div style={styles.divider}>
          <span>or</span>
        </div>

        {/* Email Login Form */}
        <form onSubmit={handleEmailLogin} style={{ width: "100%" }}>
          <input
            type="email"
            placeholder="Email"
            style={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            style={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" style={styles.submitBtn}>
            Sign In
          </button>
        </form>

        <p style={styles.linkText}>
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
}

// --------------------------------------------
// Inline Styles (clean & modern)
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

  googleBtn: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    background: "#fff",
    cursor: "pointer",
    fontSize: "1rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "1rem",
  },

  divider: {
    margin: "20px 0",
    color: "#999",
    fontSize: "0.9rem",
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
