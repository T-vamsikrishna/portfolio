
import React from 'react';
import "../css/about.css"

const About = () => {
  return (
    <section id='abt'>

    <section id='top'>

        <div className='d' id='who'>

            <h3>
                <i className="bi bi-person-fill"></i>
                Who I Am
            </h3>

            <div className="line pink"></div>

            <p>
                I’m Vamsi Krishna Tadiboyina, a B.Tech CSE student
                and an aspiring Full-Stack Web Developer.
            </p>

        </div>

        <div className='d' id='what'>

            <h3>
                <i className="bi bi-code-slash"></i>
                What I Do
            </h3>

            <div className="line blue"></div>

            <p>
                I build responsive and interactive web applications
                using HTML, CSS, JavaScript, React and Java.
            </p>

        </div>

    </section>

    <section id='btm'>

        <div className='d' id='whati'>

            <h3>
                <i className="bi bi-book-fill"></i>
                What I'm Learning
            </h3>

            <div className="line green"></div>

            <p>
                Currently improving my React, Java and DSA skills
                while building real-world projects.
            </p>

        </div>

        <div className='d' id='myg'>

            <h3>
                <i className="bi bi-bullseye"></i>
                My Goal
            </h3>

            <div className="line purple"></div>

            <p>
                My goal is to become a skilled Full-Stack Developer
                and create impactful applications.
            </p>

        </div>

    </section>

</section>
    
  )
}

export default About;