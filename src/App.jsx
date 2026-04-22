import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Button from './components/Button'
import Navbar from './components/header/Navbar'
import { Home } from './pages/1.home/Home'
import Langues from './pages/2.langues/Langues'
import France from './pages/3.france/France'

function App() {

  return (
    <div>
      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/langues" element={<Langues />} />
          <Route path="/france" element={<France />} />
        </Routes>

      </Router>
    </div>
  )
}

export default App
