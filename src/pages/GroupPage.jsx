// src/pages/GroupPage.jsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";
import { useAuth } from "../context/AuthContext";

export default function GroupPage() {
  const { groupId } = useParams();
  const { user } = useAuth();

  const [group, setGroup] = useState(null);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  // --------------------------------------
  // Fetch group info
  // --------------------------------------
  async function fetchGroup() {
    const { data, error } = await supabase
      .from("groups")
      .select("*")
      .eq("id", groupId)
      .single();

    if (!error) setGroup(data);
  }

  // --------------------------------------
  // Fetch members
  // --------------------------------------
  async function fetchMembers() {
    const { data, error } = await supabase
      .from("group_members")
      .select("user_id, users(full_name, email, avatar_url)")
      .eq("group_id", groupId);

    if (!error) {
      setMembers(data.map((m) => m.users));
    }
  }

  // --------------------------------------
  // Fetch on load
  // --------------------------------------
  useEffect(() => {
    async function load() {
      await fetchGroup();
      await fetchMembers();
      setLoading(false);
    }
    load();
  }, []);

  if (loading) return <p>Loading group...</p>;

  if (!group) return <p>Group not found.</p>;

  return (
    <div style={styles.container}>
      {/* Group Header */}
      <div style={styles.headerCard}>
        <h1 style={styles.title}>{group.name}</h1>
        <p style={styles.desc}>{group.description}</p>

        <p style={styles.inviteLabel}>Invite Code:</p>
        <p style={styles.invite}>{group.invite_code}</p>
      </div>

      {/* Members */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Members</h2>

        {members.length === 0 ? (
          <p>No members yet.</p>
        ) : (
          members.map((m, i) => (
            <div key={i} style={styles.memberCard}>
              <img
                src={m.avatar_url || "https://www.gravatar.com/avatar?d=mp"}
                alt="avatar"
                style={styles.avatar}
              />
              <div>
                <p style={styles.memberName}>{m.full_name}</p>
                <p style={styles.memberEmail}>{m.email}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Placeholder for Expenses */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Expenses</h2>
        <p>No expenses yet.</p>
      </div>

      {/* Placeholder for Activity */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Recent Activity</h2>
        <p>No activity yet.</p>
      </div>
    </div>
  );
}

// ------------------------------------------
// Styles
// ------------------------------------------
const styles = {
  container: {
    padding: "2rem",
    background: "#f7f7f7",
    minHeight: "100vh",
  },

  headerCard: {
    background: "#fff",
    padding: "1.5rem",
    borderRadius: "12px",
    marginBottom: "2rem",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
  },

  title: {
    fontSize: "2rem",
    fontWeight: 600,
    marginBottom: "0.5rem",
  },

  desc: {
    color: "#555",
    marginBottom: "1rem",
  },

  inviteLabel: {
    fontWeight: 500,
    marginTop: "10px",
  },

  invite: {
    fontSize: "1.2rem",
    fontWeight: 600,
    color: "#4F46E5",
  },

  section: {
    background: "#fff",
    padding: "1.5rem",
    borderRadius: "12px",
    marginBottom: "2rem",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
  },

  sectionTitle: {
    marginBottom: "1rem",
    fontSize: "1.4rem",
    fontWeight: 600,
  },

  memberCard: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    padding: "0.75rem",
    background: "#f4f4f4",
    borderRadius: "8px",
    marginBottom: "0.75rem",
  },

  avatar: {
    width: "45px",
    height: "45px",
    borderRadius: "50%",
    objectFit: "cover",
  },

  memberName: {
    fontWeight: 500,
  },

  memberEmail: {
    color: "#666",
    fontSize: "0.9rem",
  },
};
