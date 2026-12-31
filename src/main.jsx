import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './global/iframe.js'
import App from './App.jsx'
import Swap from './pages/Swap.jsx'
import Home from './pages/Home.jsx'

import { BrowserRouter, Routes, Route } from 'react-router'
import Profile from './pages/Profile.jsx'
import Auction from './pages/auction.jsx'
import { demoAuction } from './pages/auctionDemo.js'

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
          <Route path="auctions" element={<Auction auction={demoAuction} />} />
          <Route path="profile/:id/:handle" element={<Profile />} />
        {/* Right —if you only define /profile/:id/:handle, then /profile/42 won’t match. 
        Keep both routes, but put <ProfielByRedirect/> into the id-only one:

ProfileByIdRedirect looks up the user by ID, gets their username/handle, 
then redirects with React Router’s <Navigate replace /> to /profile/42/lilicorn, 
preserving the query string (?embed=1). The ID remains the lookup key, so the 
slug is only for readability. */}
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
