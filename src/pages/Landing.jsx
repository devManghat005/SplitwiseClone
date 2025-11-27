// src/pages/Landing.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <section className="landing">
      <div className="landing-content">
        <h1>Track shared expenses with your friends.</h1>
        <p>
          A simple, professional Splitwise-style app. Create groups, add
          expenses, and see who owes whom at a glance.
        </p>

        <div className="landing-actions">
          <Link to="/app" className="btn btn-primary">
            Go to app
          </Link>
          <a
            href="https://supabase.com"
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary"
          >
            Powered by Supabase
          </a>
        </div>
      </div>
    </section>
  );
}
