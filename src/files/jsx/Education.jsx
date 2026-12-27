import React from "react";
import "../css/Education.css";

function Education() {
  const educationData = [
    {
      icon: "🎓",
      degree: "B.Tech - Computer Science Engineering",
      institution: "RV Institute of Technology",
      location: "Guntur",
      year: "2023 - 2027",
      score: "CGPA: 8.5",
    },
    {
      icon: "📚",
      degree: "Intermediate (MPC)",
      institution: "Sri Chaitanya Junior College",
      location: "Tenali",
      year: "2021 - 2023",
      score: "77.4%",
    },
    {
      icon: "🏫",
      degree: "SSC",
      institution: "NSSMH School",
      location: "Tenali",
      year: "2021",
      score: "535 Marks",
    },
  ];

  return (
    <section id="education" className="education-section">
      <div className="education-overlay"></div>

      <div className="education-content">
        <h1 className="education-heading">Education</h1>

        <div className="timeline">
          {educationData.map((item, index) => (
            <div
              key={index}
              className={`timeline-item ${
                index % 2 === 0 ? "left" : "right"
              }`}
            >
              <div className="timeline-content">
                <span className="year-badge">{item.year}</span>

                <div className="edu-icon">{item.icon}</div>

                <h2>{item.degree}</h2>

                <h3>{item.institution}</h3>

                <p>{item.location}</p>

                <div className="score">{item.score}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;