// src/pages/TestAuth.jsx
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function TestAuth() {
  const [user, setUser] = useState(null);

  async function handleGoogleLogin() {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin + "/testauth",
      },
    });

    if (error) {
      console.error("Google login error:", error.message);
      alert(error.message);
    }
  }

  // Get session if redirected back
  useEffect(() => {
    async function loadUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setUser(user);
    }

    loadUser();
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Test Google Auth</h1>

      <button onClick={handleGoogleLogin} style={{ padding: "10px", fontSize: "16px" }}>
        Sign in with Google
      </button>

      <pre style={{ marginTop: "2rem", background: "#eee", padding: "1rem" }}>
        {user ? JSON.stringify(user, null, 2) : "No user logged in"}
      </pre>
    </div>
  );
}
