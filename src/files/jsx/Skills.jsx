import React, { useEffect, useState } from "react";
import "../css/Skills.css";

function Skills() {
  const skills = [
    {
      title: "Java",
      desc: "Object Oriented Programming",
      img: "/java.png",
    },
    {
      title: "HTML",
      desc: "Structure of Modern Websites",
      img: "/html1.svg",
    },
    {
      title: "CSS",
      desc: "Creative & Responsive Design",
      img: "/css.svg",
    },
    {
      title: "JavaScript",
      desc: "Interactive Web Applications",
      img: "/js.png",
    },
    {
      title: "React",
      desc: "Frontend UI Development",
      img: "/React.svg",
    },
    {
      title: "MongoDB",
      desc: "NoSQL Database Management",
      img: "/mongodb.jpg",
    },
    {
      title: "Node.js",
      desc: "Backend Server Development",
      img: "/Node.js.svg",
    },
    {
      title: "Express.js",
      desc: "Building RESTful APIs",
      img: "/express.svg",
    },
    {
      title: "Git",
      desc: "Version Control System",
      img: "/Git.svg",
    },
    {
      title: "GitHub",
      desc: "Code Collaboration & Hosting",
      img: "/github.png",
    },
   
    {
      title: "REST API",
      desc: "Client-Server Communication",
      img: "/restapi.png",
    },
    {
      title: "Data Structures",
      desc: "Efficient Problem Solving",
      img: "/datastructures.png",
    },
    {
      title: "Algorithms",
      desc: "Logical & Optimized Solutions",
      img: "algorithms.png",
    },
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % skills.length);
    }, 1500);

    return () => clearInterval(interval);
  }, [skills.length]);

  const getPosition = (index) => {
    if (index === current) {
      return "skill-card active";
    }

    if (index === (current + 1) % skills.length) {
      return "skill-card next";
    }

    if (index === (current - 1 + skills.length) % skills.length) {
      return "skill-card prev";
    }

    return "skill-card hidden";
  };

  return (
    <div id="skills-container" className="skills-container">
      <div className="background-glow"></div>

      <h1 className="skills-heading">My Skills</h1>

      <div className="skills-slider">
        {skills.map((skill, index) => (
          <div className={getPosition(index)} key={index}>
            <div className="skill-icon">
              <img src={skill.img} alt={skill.title} />
            </div>

            <h2>{skill.title}</h2>

            <p>{skill.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skills;