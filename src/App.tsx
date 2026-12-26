import { BrowserRouter, Routes, Route } from 'react-router'
// import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import Tasbeeh from './pages/Tasbeeh'
import AdhkarPage from './pages/AdhkarPage'
import { morningAdhkar } from './data/adhkar'
import { eveningAdhkar } from './data/eveningAdhkar'
import { sleepAdhkar } from './data/sleepAdhkar'
import Duas from './pages/Duas'
import Quran from './pages/Quran'
import SurahPage from './pages/SurahPage'
import Achievements from './pages/Achievements'
import Layout from './components/layout/Layout'
import JuzPage from './pages/JuzPage'
import MushafPage from './pages/MushafPage'

export default function App() {
 return (
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/tasbeeh" element={<Tasbeeh />} />
        <Route path="/dua" element={<Duas />} />
        <Route path="/quran" element={<Quran />} />
        <Route path="/quran/:id" element={<SurahPage />} />
        <Route path="/quran/juz/:id" element={<JuzPage />} />
        <Route path="/quran/page/:id" element={<MushafPage />} />
        <Route path="/achievements" element={<Achievements />} />
        <Route path="/adhkar/morning" element={<AdhkarPage key="morning" title="أذكار الصباح" list={morningAdhkar} />} />
        <Route path="/adhkar/evening" element={<AdhkarPage key="evening" title="أذكار المساء" list={eveningAdhkar} />} />
        <Route path="/adhkar/sleep" element={<AdhkarPage key="sleep" title="أذكار النوم" list={sleepAdhkar} />} />
      </Route>
    </Routes>
  </BrowserRouter>
)
  
}