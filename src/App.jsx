import { useEffect } from "react";
import Header from "./global/Header.jsx"
import Footer from "./global/Footer.jsx"
import { installDisplayEffects, randomizeAccentColors } from "./global/display.js"
import { Outlet, useLocation } from "react-router";

function App() {
  useEffect(() => { 
    randomizeAccentColors();
    return installDisplayEffects();
  }, 
  []);

  const { pathname } = useLocation();


  return (
    <>
      <Header />
      <Outlet />
      {pathname !== "/swapping" && <Footer />
      /*
      React renders <Footer /> only when the condition on the left is true. 
      On /swapping, it’s false, so the footer isn’t rendered; on other routes, it is.
       */}
    
    </>
  )
}

export default App
