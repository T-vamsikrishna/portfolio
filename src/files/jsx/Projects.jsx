
import React from "react";
import "../css/Projects.css";

function Projects() {

  const projects = [
    {
      title: "Typing Speed Test",
      desc: "A web application that allows users to test their typing speed and accuracy with different difficulty levels.",
      technologies: ["React", "Node.js", "Express", "MongoDB"],
      features: [
        "Random typing paragraphs",
        "Different difficulty levels",
        "Typing speed and accuracy calculation"
      ],
      demo: "#",
      github: "#"
    },

    {
     title: "AI Chat Bot",

desc: "An AI-powered chatbot application that allows users to interact with an AI assistant and get responses to their questions.",

technologies: ["React", "Node.js", "Express.js", "Gemini API"],

features: [
  "Chat with AI assistant",
  "Get real-time AI-generated responses",
  "Simple and interactive chat interface",
  "Send and receive messages dynamically"
],
      demo: "https://aichatbot14.netlify.app/",
      github: "https://github.com/T-vamsikrishna/aifrontend"
    },

    {
      title: "Tripify Travel Website",
      desc: "A travel website designed to help users explore destinations and discover travel information.",
      technologies: ["HTML", "CSS", "JavaScript"],
      features: [
        "Responsive travel website",
        "Destination information",
        "User-friendly interface"
      ],
      demo: "https://tripifygofar.netlify.app/",
      github: "#"
    }
  ];

  return (
    <div id="projects-container" className="projects-container">

      <h1 className="projects-heading">My Projects</h1>

      <p className="projects-subtitle">
        Some of the projects I have built while learning and developing my skills.
      </p>

      <div className="projects-grid">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>

            <h2>{project.title}</h2>

            <p className="project-description">
              {project.desc}
            </p>

            <div className="tech-stack">

              {project.technologies.map((tech, index) => (
                <span key={index}>
                  {tech}
                </span>
              ))}

            </div>

            <ul>
              {project.features.map((feature, index) => (
                <li key={index}>
                  {feature}
                </li>
              ))}
            </ul>

            <div className="project-buttons">

              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
              >
                Live Demo
              </a>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Projects;


