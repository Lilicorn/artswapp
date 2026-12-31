import { NavLink } from "react-router";
import { randomizeAccentColors, navigationLinks } from "./display.js";
import Logo from "./Logo.jsx";

export default function Footer(){
    return (
        <footer className="randomizer">
        <div>
            <div>
                <Logo className="footer-logo"></Logo>
                <p>@ All rigths reserved <span style={{margin: "0.65 rem"}}>(...not really)</span></p>
                <p>Made with ❤︎⁠ by Lilicorn and Choco</p>
            </div>
            <div>
                <a href="#back2top">Back to top</a>
                {navigationLinks.map(([label, path]) => (
                                            <NavLink key={path} to={path}>
                                                {label}
                                            </NavLink>
                                        ))}
            </div>
        </div>
    </footer>
    )
}