import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import GrayAtmosphere from './components/GrayAtmosphere'
import CursorFollower from './components/CursorFollower'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Certificates from './pages/Certificates'

import Resume from './pages/Resume'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import SkillNetwork from './pages/Skills'  

export default function App() {
  return (
    <div className="app">
      <GrayAtmosphere />
      <CursorFollower />
      <Navbar />
      <main style={{ flex: 1, position: 'relative', zIndex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/skills" element={<SkillNetwork />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/about" element={<About />} /> {/* ✅ fixed lowercase */}
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="footer" style={{ position: 'relative', zIndex: 1 }}>
        © {new Date().getFullYear()} Nitish Singh // Web3 &amp; Full Stack Portfolio
      </footer>
    </div>
  )
}
