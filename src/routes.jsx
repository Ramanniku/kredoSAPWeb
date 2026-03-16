import { Routes, Route } from 'react-router-dom'
import App from './App'
import React from 'react'
import ContactPage from './pages/contact'
import AboutUS from './pages/AboutUS'
import SAPService from './pages/SAPService'
import SAPSolutions from './pages/SAPSolutions'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/aboutus" element={<AboutUS />} />
      <Route path="/sapService" element={<SAPService />} />
      <Route path="/sapSolutions" element={<SAPSolutions />} />
  
    
    </Routes>
  )
}