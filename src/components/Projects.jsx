import React from "react";
import "./Projects.css";

function Projects() {
  const projectList = [
    {
      name: "Notes App",
      desc: "A React.js Notes App with Search Functionality.",
      link: "https://github.com/Nihar-Debnath/notes_app",
    },
    {
      name: "Weather App",
      desc: "Displays live weather using the OpenWeather API.",
      link: "https://github.com/Nihar-Debnath/weather_app",
    },
    {
      name: "Todo App",
      desc: "Task management app with local storage support.",
      link: "https://github.com/Nihar-Debnath/todo_app",
    },
  ];

  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>
      <div className="project-grid">
        {projectList.map((p, index) => (
          <div className="project-card" key={index}>
            <h3>{p.name}</h3>
            <p>{p.desc}</p>

            {/* ✅ Corrected button with link */}
            <button
              className="btn"
              onClick={() => window.open(p.link, "_blank")}
            >
              View on GitHub
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
