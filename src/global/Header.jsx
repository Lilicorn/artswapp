import BubbleArrow from "./BubbleArrow";
import Logo from "./Logo";
import Username from "./Username";

export default function Header(){
    return (
        <header id="back2top">
        <nav className="randomizer">
            <Logo className="header-logo"/>
            <a href="home.html" target="_self"><img src="../logo/S.PNG" className="mini-logo-box"/></a>
            <div id="desktopview" className="links-right">
                <div id="navitems" className="links-right">
            <a className="nav-link" href="home.html">Home</a>
            <a className="nav-link" href="swapping.html">Swapping</a>
            <a className="nav-link" href="auction.html">Auctions</a>
            <a className="nav-link" href="#">Events</a>
                </div>
                
            <input type="search" className="searchbar" placeholder="Search..."/>
            <div id="hamburber">
                    <span className="fa-solid fa-bars"></span>
                    <div id="mobileview" className="dropdown-menu">
                        <BubbleArrow className="dropdown-arrow" aria-hidden="true"/>
                    </div>
            </div>
            <div className="profile-dropdown">
                <button  type="button" aria-expanded="false">
                    <img className="nav-pfp" src="../debug/huh.jpg"/>
                </button>
                <div className="dropdown-menu" id="profile-dropdown-menu">
                        <BubbleArrow className="dropdown-arrow" aria-hidden="true"/>
                    
                        <div className="profile-dropdown-div">
                            <img className="nav-pfp" src="../debug/huh.jpg"/>
                            <Username className="display">displayname woah yay</Username>
                            <div id="displaymode">
                                <i id="modeicon" className="fa-solid fa-sun"></i>
                            </div>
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