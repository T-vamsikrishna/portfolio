
import './App.css';
import Navbar from './files/jsx/Navbar';
import Main from './files/jsx/Main';
import React, { Component } from 'react'
import About from './files/jsx/About';
import Space from './files/jsx/Space';
import Skills from './files/jsx/Skills';
import Education from './files/jsx/Education';
import Contact from './files/jsx/Contact';
import Projects from './files/jsx/Projects';

class App extends Component {
  render() {
    return (
      <div>
        <Navbar/>
        <Main/>
        <Space/>
        <About/>
        <Space/>
        <Skills/>
       
        <Space/>
        <Projects/>
        <Space/>
        <Education/>
       
<Space/>
        <Contact/>
        
      </div>
    )
  }
}


export default App;