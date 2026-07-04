import React from "react"
import { useState } from "react"
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom"
import AboutMe from './AboutMe.jsx'
import Home from './Home.jsx'
import Projects from './Projects.jsx'
import Resume from './Resume.jsx'
import './App.css'
export default function App() {
  return (
    <div>
      <BrowserRouter basename='/'>
        <nav className="navBar">
          <NavLink to="/" className="navLink">Home</NavLink>
          <NavLink to="/about-me" className="navLink">AboutMe</NavLink>
          <NavLink to="/projects" className="navLink">Projects</NavLink>
          <NavLink to="/resume" className="navLink">Resume</NavLink>
        </nav>

        <Routes>
          <Route path ="/" element={<Home/>}></Route>
          <Route path="/about-me" element={<AboutMe/>}></Route>
          <Route path="/projects" element={<Projects/>}></Route>
          <Route path="/resume" element={<Resume/>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}