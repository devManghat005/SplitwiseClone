// src/pages/NotFound.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="page">
      <header className="page-header">
        <h2>Page not found</h2>
        <p className="page-subtitle">
          The page you are looking for doesn&apos;t exist.
        </p>
      </header>
      <Link to="/" className="btn btn-primary">
        Back to home
      </Link>
    </section>
  );
}
