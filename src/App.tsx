import { BrowserRouter, Routes, Route } from 'react-router'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Tasbeeh from './pages/Tasbeeh'
import MorningAdhkar from './pages/MorningAdhkar'

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/tasbeeh" element={<Tasbeeh />} />
        <Route path="/adhkar/morning" element={<MorningAdhkar />} />
      </Routes>
    </BrowserRouter>
  )
}