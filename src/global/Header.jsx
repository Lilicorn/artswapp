import { useState } from "react";

import { NavLink } from "react-router";
import BubbleArrow from "./BubbleArrow";
import { randomizeAccentColors } from "./display";
import Logo from "./Logo";
import Username from "./Username";

const navigationLinks = [
    ["Home", "/"],
    ["Swapping", "/swapping"],
    ["Auctions", "auction.html"],
    ["Events", "#"],
];

export default function Header() {
    const [openMenu, setOpenMenu] = useState(null);
    const [isDark, setIsDark] = useState(() => document.body.classList.contains("dark"));

    const toggleMenu = (menu) => {
        setOpenMenu((currentMenu) => currentMenu === menu ? null : menu);
    };



    const toggleDisplayMode = () => {
        randomizeAccentColors();
        const nextIsDark = !document.body.classList.contains("dark");
        document.body.classList.toggle("dark", nextIsDark);
        setIsDark(nextIsDark);
    };

    return (
        <header id="back2top">
            <nav className="randomizer">
                <Logo className="header-logo" />
                <a href="home.html" target="_self"><img src="/logo/S.PNG" className="mini-logo-box" alt="Artswapp home" /></a>
                <div id="desktopview" className="links-right">
                    <div className="desktop-nav-links">
                        {navigationLinks.map(([label, path]) => (
                            <NavLink className="nav-link" key={path} to={path}>
                                {label}
                            </NavLink>
                        ))}
                    </div>
                    <input type="search" className="searchbar" placeholder="Search..." aria-label="Search" />
                    <div id="hamburber">
                        <button type="button" aria-label="Toggle navigation menu" aria-expanded={openMenu === "navigation"} onClick={() => toggleMenu("navigation")}>
                            <span className="fa-solid fa-bars" aria-hidden="true"></span>
                        </button>
                        <div id="mobileview" className={`dropdown-menu${openMenu === "navigation" ? " menu-open" : ""}`}>
                            <BubbleArrow className="dropdown-arrow" aria-hidden="true" />
                            {navigationLinks.map(([label, path]) => (
                                <NavLink className="nav-link" key={path} to={path}>
                                    {label}
                                </NavLink>
                            ))}
                        </div>
                    </div>
                    <div className="profile-dropdown">
                        <button type="button" aria-label="Toggle profile menu" aria-expanded={openMenu === "profile"} onClick={() => toggleMenu("profile")}>
                            <img className="nav-pfp" src="/debug/huh.jpg" alt="Profile" />
                        </button>
                        <div className={`dropdown-menu${openMenu === "profile" ? " menu-open" : ""}`} id="profile-dropdown-menu">
                            <BubbleArrow className="dropdown-arrow" aria-hidden="true" />

                            <div className="profile-dropdown-div">
                                <img className="nav-pfp" src="/debug/huh.jpg" alt="Profile" />
                                <Username className="display">displayname woah yay</Username>
                                <button type="button" id="displaymode" aria-label="Toggle color mode" onClick={toggleDisplayMode}>
                                    <i id="modeicon" className={`fa-solid ${isDark ? "fa-moon" : "fa-sun"}`} aria-hidden="true"></i>
                                </button>
                                <Username className="handle">usernameinitsmaxlength111</Username>

                            </div>

                            <p id="userstatus">status</p>
                            <a href="settings.html">Settings</a>
                            <a href="#">Notifications</a>

                            <a href="settings.html">About</a>
                            <a href="settings.html">Help</a>

                            <a id="sign-out-link" href="sign-in.html?embed=1">Sign out</a>

                        </div>
                    </div>
                </div>
            </nav>
        </header>
    )
}