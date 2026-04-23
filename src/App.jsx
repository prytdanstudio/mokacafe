import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Footer, Navbar, ScrollToTop } from './components'
import { translations } from './content'
import HomePage from './pages/HomePage'
import MenuPage from './pages/MenuPage'

function AppShell() {
  const [language, setLanguage] = useState('EN')
  const t = translations[language]

  return (
    <div className="min-h-screen bg-cream text-espresso">
      <ScrollToTop />
      <Navbar t={t} language={language} setLanguage={setLanguage} />
      <Routes>
        <Route path="/" element={<HomePage t={t} />} />
        <Route path="/menu" element={<MenuPage t={t} />} />
      </Routes>
      <Footer t={t} />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}
