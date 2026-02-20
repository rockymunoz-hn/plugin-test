import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import CrmDashboard from './pages/CrmDashboard.tsx'
import CrmDashboard2 from './pages/CrmDashboard2.tsx'
import CrmDashboard3 from './pages/CrmDashboard3.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/crm" element={<CrmDashboard />} />
        <Route path="/crm2" element={<CrmDashboard2 />} />
        <Route path="/crm3" element={<CrmDashboard3 />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
