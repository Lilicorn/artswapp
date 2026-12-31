import { useEffect } from "react"
import Username from "../global/Username.jsx"
import Tags from "../global/Tags.jsx"
import SimpleTag from "../global/Tag.jsx"
import { randomizeAccentColors } from "../global/display.js"
import './profile.css'

export default function Profile() {
    useEffect(() => {
        randomizeAccentColors();
    }, []);

    return (<profile-page>
        <section id="banner">

        </section>
        <main >
            <section className="profile-header randomizer">
                <div className="fortheflex">
                    <div className="pfp"><img src="../debug/huh.jpg" alt="pfp" /></div>
                    <div className="profile-details">

                        <div className="row top-row">
                            <Username className="display">displayname woah yay</Username>
                            <div><i className="fa-solid fa-star"></i>
                                4.5</div>
                        </div>

                        <div className="row bottom-row">
                            <Username className="handle">usernameinitsmaxlength111</Username>
                            <span className="swapslots">0/5 swaps</span>
                        </div>

                    </div>
                </div>
                <div className="buttons">
                    <button>Swap</button>
                    <button style={{ backgroundColor: "black", color: "var(--accent-color)" }}>Report</button>
                </div>
            </section>
            <section className="tags randomizer">

                <h2>Tags</h2>
                <Tags className="randomizer">
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                    <SimpleTag className="randomizer">lorem</SimpleTag>
                </Tags>
            </section>
            <section className="bio randomizer">
                <h2>Bio</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Debitis alias, nihil incidunt et ipsa in ex quo ea possimus facilis ab cupiditate odit asperiores, maiores eius sapiente impedit? Magnam tempore rem ipsa odit nostrum? Vero, eligendi quidem. Eligendi libero minus quaerat veritatis adipisci aliquid vitae ut saepe alias voluptatibus. Reprehenderit in modi asperiores, sunt, fugit pariatur eos odio natus expedita sapiente fuga magnam eius blanditiis, quaerat odit quasi repellendus excepturi nostrum dolorum aspernatur hic beatae? Pariatur doloribus voluptates quo eaque rerum corporis deleniti doloremque a provident ipsa, deserunt dicta nesciunt quis! Nesciunt dignissimos excepturi ipsum ad corrupti fugiat quam adipisci.</p>

                <div className="buttonbg">
                    <button id="seemorebio">see more</button></div>
            </section>
            <section className="socials randomizer">
                <h2>Socials</h2>
                <ul>
                    <li>a mellette levo tortenet</li>
                    <li>reszponziv lesz</li>
                    <li>ehhez kepest itt</li>
                    <li>mert itt linkek vannak</li>
                </ul>
            </section>
            <section className="portfolio randomizer">
                <h2>Portfolio</h2>
                <div className="images"></div>
                <div className="buttonbg">
                    <button id="seemoreportfolio">see more</button>
                </div>
            </section>
            <section className="swaps randomizer">
                <h2>Swapped drawings</h2>
                <div className="images"></div>
                <div className="buttonbg">
                    <button id="seemoreswaps">see more</button></div>
            </section>
        </main>
    </profile-page>)
}