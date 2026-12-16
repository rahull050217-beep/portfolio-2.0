"use client";

import { useState } from "react";
import Image from "next/image";

const projects = [
  {
    title: "Civic Issue Reporter",
    category: "Full Stack",
    image: "/projects/project-one.png",
    description:
      "Crowdsourced app to report potholes, garbage and streetlight issues, with automatic routing to the right municipal department.",
    tech: ["React", "Node.js", "MongoDB"],
    live: "https://example.com",
    github: "https://github.com/yourusername/project-one",
  },
  {
    title: "Project Two",
    category: "Frontend",
    image: "/projects/project-two.png",
    description: "One or two lines about what it does and why you built it.",
    tech: ["Next.js", "CSS"],
    live: "",
    github: "https://github.com/yourusername/project-two",
  },
  {
    title: "Project Three",
    category: "Frontend",
    image: "",
    description: "One or two lines about what it does and why you built it.",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://example.com",
    github: "",
  },
];

const categories = ["All", ...new Set(projects.map((p) => p.category))];

export default function Projects() {
  const [active, setActive] = useState("All");
  const visible =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="projects" className="projects">
      <div className="container">
        <p className="section-label">Projects</p>
        <h2 className="section-title">
          Things I&apos;ve <span className="gradient">built</span>
        </h2>

        <div className="filters">
          {categories.map((c) => (
            <button
              key={c}
              className={`filter-btn ${active === c ? "active" : ""}`}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="project-grid">
          {visible.map((p) => (
            <article key={p.title} className="project-card">
              {p.image && (
                <Image
                  src={p.image}
                  alt={`Screenshot of ${p.title}`}
                  width={640}
                  height={360}
                  className="project-thumb"
                />
              )}
              <h3>{p.title}</h3>
              <p className="project-desc">{p.description}</p>

              <div className="chips">
                {p.tech.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>

              <div className="project-links">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer">
                    Live demo ↗
                  </a>
                )}
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer">
                    GitHub ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}