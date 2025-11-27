// src/context/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

const AuthContext = createContext();

// Custom hook to access auth
export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // True until session is restored

  // -----------------------------
  // Google OAuth Sign-in
  // -----------------------------
  async function signInWithGoogle() {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin + "/home",
      },
    });

    if (error) {
      console.error("Google OAuth Error:", error.message);
    }

    return { data, error };
  }

  // -----------------------------
  // Email/Password Sign-up
  // -----------------------------
  async function signUp(email, password, metadata = {}) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: metadata,
      },
    });

    if (error) {
      console.error("Sign-up error:", error.message);
    }

    return { data, error };
  }

  // -----------------------------
  // Email/Password Sign-in
  // -----------------------------
  async function signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error("Sign-in error:", error.message);
    }

    return { data, error };
  }

  // -----------------------------
  // Sign-out
  // -----------------------------
  async function signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) console.error("Sign-out error:", error.message);
  }

  // -----------------------------
  // Load existing session on refresh
  // -----------------------------
  useEffect(() => {
    async function getInitialSession() {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        console.error("Session load error:", error.message);
      } else {
        setUser(data.session?.user ?? null);
      }

      setLoading(false);
    }

    getInitialSession();

    // Listen for auth state changes (login, logout, refresh)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  // -----------------------------
  // Context value
  // -----------------------------
  const value = {
    user,
    loading,
    signInWithGoogle,
    signUp,
    signIn,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
