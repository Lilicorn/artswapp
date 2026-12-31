import { useEffect } from "react";
import Header from "./global/Header.jsx"
import Footer from "./global/Footer.jsx"
import { installDisplayEffects, randomizeAccentColors } from "./global/display.js"
import { Outlet } from "react-router";

function App() {
  useEffect(() => { 
    randomizeAccentColors();
    return installDisplayEffects() 
  }, 
  []);

  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}

export default App
