import { useEffect } from "react";
import Header from "./global/Header"
import { installDisplayEffects } from "./global/display.js"
import { Outlet } from "react-router";

function App() {
  useEffect(() => installDisplayEffects(), []);

  return (
    <>
      <Header></Header>
      <Outlet />
    </>
  )
}

export default App
