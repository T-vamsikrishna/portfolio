import React from 'react'
import '../css/Main.css'

function Main() {

  const downloadResume = () => {
    const link = document.createElement("a");

    link.href = "/resume.pdf"; // file inside public folder

    link.download = "Vamsi_Krishna_Resume.pdf";

    link.click();
  };

  return (
    <section id='comp'>
      <section id='body'>

        <section id='left'>
          <div id='inner'>

            <h2>
              Hii this is <br />
              Vamsi Krishna Tadiboyina, <br />
              <span>a Aspiring Fullstack Web Developer 🧑🏻‍💻</span>
            </h2>

          </div>

          <button id='dr' onClick={downloadResume}>
            Download Resume
          </button>

          <ol id='ll'>
            <li><a href='https://www.linkedin.com/in/tadiboyina-vamsi-krishna-008740355/'  target="_blank" rel="noopener noreferrer"  ><i className="bi bi-linkedin"></i></a></li>
            <li><a href='https://github.com/T-vamsikrishna'  target="_blank" rel="noopener noreferrer" ><i className="bi bi-github"></i></a></li>
            <li><a href='mailto:tvamsikrishna173@gmail.com' target="_blank" rel="noopener noreferrer" ><i className="bi bi-envelope-at-fill"></i></a></li>
            <li><a href='https://www.instagram.com/vamsikrishna__1/'  target="_blank" rel="noopener noreferrer" ><i className="bi bi-instagram"></i></a></li>
            <li><a href='./'><i className="bi bi-twitter-x"  target="_blank" rel="noopener noreferrer" ></i></a></li>
          </ol>

        </section>

        <div id='right'>
          <img src="Vams1.jpg" alt="" />
        </div>

      </section>
    </section>
  )
}

export default Main