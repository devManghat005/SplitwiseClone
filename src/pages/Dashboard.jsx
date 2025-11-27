// src/pages/Dashboard.jsx
import React from "react";

export default function Dashboard() {
  return (
    <section className="page">
      <header className="page-header">
        <h2>Your Groups</h2>
        <p className="page-subtitle">
          This is where you’ll see and manage all your shared expense groups.
        </p>
      </header>

      <div className="card empty-state">
        <p>No groups yet.</p>
        <p className="muted">
          In the next steps, we&apos;ll connect this to Supabase and let you
          create groups and invite others.
        </p>
      </div>
    </section>
  );
}
