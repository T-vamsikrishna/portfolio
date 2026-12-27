import React, { useEffect } from 'react'
import About from './About'
import Skills from './Skills';
import Contact from './Contact';
import Education from './Education';
import Projects from './Projects';
import '../css/navbar.css'
function Navbar() {

  useEffect(() => {

    let name = "Tadiboyina vamsi krishna";
    let index = 0;
    let disp = document.getElementById("ld");

    disp.innerText = "";

    let timer;

    function typeLetters() {
      if (index < name.length) {
        disp.innerHTML += name[index] === " " ? "&nbsp;" : name[index];
        index++;

        timer = setTimeout(typeLetters, 500);
      }
    }

    typeLetters();

    return () => clearTimeout(timer);

  },[]);

  return (
    <section id='navbar'>
      <div id='ld'>
        
      </div>
      <div id='rd'>
        <ol>
          <li><a href='./'>Home</a></li>
          <li><a href='#abt'>About</a></li>
          <li><a href='#skills-container'>Skills</a></li>
          <li><a href="#projects-container">Projects</a></li>
          <li><a href='#education'>Education</a></li>
          <li><a href='#contact'>Contact</a></li>
            </ol>

      </div>
    </section>
  )
}
export default Navbar