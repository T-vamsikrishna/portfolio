
import './App.css';
import Navbar from './files/Navbar';
import Main from './files/Main';
import React, { Component } from 'react'
import About from './files/About';
import Space from './files/Space';
import Skills from './files/Skills';
import Education from './files/Education';
import Contact from './files/Contact';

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
        <Education/>
        <space/>
<Space/>
        <Contact/>
        
      </div>
    )
  }
}


export default App;