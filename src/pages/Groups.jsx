// src/pages/Groups.jsx
import React, { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";
import { useAuth } from "../context/AuthContext";

export default function Groups() {
  const { user } = useAuth();

  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newGroupName, setNewGroupName] = useState("");
  const [newGroupDesc, setNewGroupDesc] = useState("");
  const [inviteCode, setInviteCode] = useState("");

  const [msg, setMsg] = useState("");

  // --------------------------------------------------
  // Load groups user belongs to
  // --------------------------------------------------
  async function fetchGroups() {
    const { data, error } = await supabase
      .from("group_members")
      .select("groups(id, name, invite_code)")
      .eq("user_id", user.id);

    if (!error && data) {
      setGroups(data.map((gm) => gm.groups));
    }

    setLoading(false);
  }

  useEffect(() => {
    fetchGroups();
  }, []);

  // --------------------------------------------------
  // Create a new group
  // --------------------------------------------------
  async function createGroup() {
    setMsg("");

    const invite = crypto.randomUUID().slice(0, 8);

    const { data: group, error } = await supabase
      .from("groups")
      .insert({
        name: newGroupName,
        description: newGroupDesc,
        created_by: user.id,
        invite_code: invite
      })
      .select()
      .single();

    if (error) {
      setMsg(error.message);
      return;
    }

    await supabase.from("group_members").insert({
      group_id: group.id,
      user_id: user.id
    });

    setMsg("Group created!");
    setNewGroupName("");
    setNewGroupDesc("");
    fetchGroups();
  }

  // --------------------------------------------------
  // Join group via invite code
  // --------------------------------------------------
  async function joinGroup() {
    setMsg("");

    const { data: group, error } = await supabase
      .from("groups")
      .select("*")
      .eq("invite_code", inviteCode)
      .single();

    if (error || !group) {
      setMsg("Invalid invite code.");
      return;
    }

    const { error: joinErr } = await supabase
      .from("group_members")
      .insert({
        group_id: group.id,
        user_id: user.id
      });

    if (joinErr) {
      setMsg(joinErr.message);
      return;
    }

    setMsg("Joined group!");
    setInviteCode("");
    fetchGroups();
  }

  if (loading) return <p style={{ padding: "2rem" }}>Loading groups...</p>;

  return (
    <div style={styles.container}>
      <h1>Your Groups</h1>

      <p style={{ marginTop: "5px", color: "#555" }}>
        Create or join groups to split expenses with others.
      </p>

      {msg && <p style={styles.msg}>{msg}</p>}

      {/* Create Group */}
      <div style={styles.section}>
        <h2>Create a Group</h2>

        <input
          style={styles.input}
          placeholder="Group Name"
          value={newGroupName}
          onChange={(e) => setNewGroupName(e.target.value)}
        />

        <input
          style={styles.input}
          placeholder="Description"
          value={newGroupDesc}
          onChange={(e) => setNewGroupDesc(e.target.value)}
        />

        <button style={styles.btn} onClick={createGroup}>
          Create Group
        </button>
      </div>

      {/* Join Group */}
      <div style={styles.section}>
        <h2>Join a Group</h2>

        <input
          style={styles.input}
          placeholder="Enter Invite Code"
          value={inviteCode}
          onChange={(e) => setInviteCode(e.target.value)}
        />

        <button style={styles.btn} onClick={joinGroup}>
          Join Group
        </button>
      </div>

      {/* Group List */}
      <div style={styles.section}>
        <h2>Your Groups</h2>

        {groups.length === 0 ? (
          <p>You haven't joined any groups yet.</p>
        ) : (
          groups.map((g) => (
            <div
              key={g.id}
              style={styles.groupCard}
              onClick={() => (window.location.href = `/groups/${g.id}`)}
            >
              <h3>{g.name}</h3>
              <p style={{ color: "#666" }}>Invite Code: {g.invite_code}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "2rem",
    background: "#f7f7f7",
    minHeight: "100vh",
  },

  section: {
    background: "#fff",
    padding: "1.5rem",
    borderRadius: "12px",
    marginTop: "2rem",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
  },

  input: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },

  btn: {
    marginTop: "1rem",
    padding: "10px 16px",
    background: "#4F46E5",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },

  groupCard: {
    padding: "1rem",
    background: "#f4f4f4",
    borderRadius: "8px",
    marginTop: "1rem",
    cursor: "pointer",
  },

  msg: {
    marginTop: "1rem",
    padding: "10px",
    background: "#E0F2FE",
    color: "#0369A1",
    borderRadius: "8px",
  },
};
