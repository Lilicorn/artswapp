import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Swap from './pages/Swap.jsx'
import Home from './pages/Home.jsx'

import { BrowserRouter, Routes, Route } from 'react-router'
import Profile from './pages/Profile.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
        {/* <Route index element={<EntryRoute />} */}
          <Route index element={<Home />} />
          <Route path="home" element={<Home />} />
          <Route path="swapping" element={<Swap />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
