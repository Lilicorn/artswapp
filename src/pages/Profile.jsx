import { useEffect, useRef, useState } from "react"
import Username from "../global/Username.jsx"
import Tags from "../global/Tags.jsx"
import SimpleTag from "../global/Tag.jsx"
import { randomizeAccentColors } from "../global/display.js"
import './profile.css'
import { useParams } from "react-router"
import { normalizeList } from "../global/normalizer.js"
import { createDemoUsers, imgdebug } from "../global/debug.js"; // Adjust the import based on your file structure
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

function useHasOverflow(ref, isOpen) {
    const [hasOverflow, setHasOverflow] = useState(false);

    useEffect(() => {
        const section = ref.current;
        if (!section || isOpen) return undefined;

        let frame;
        const measure = () => {
            if (frame !== undefined) cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                setHasOverflow(section.scrollHeight > section.clientHeight + 1);
            });
        };

        const observer = new ResizeObserver(measure);
        observer.observe(section);
        section.querySelectorAll(".images, p").forEach(element => observer.observe(element));
        window.addEventListener("resize", measure);
        measure();

        return () => {
            observer.disconnect();
            window.removeEventListener("resize", measure);
            if (frame !== undefined) cancelAnimationFrame(frame);
        };
    }, [ref, isOpen]);

    return hasOverflow;
}

export default function Profile() {
    const [openSections, setOpenSections] = useState({});
    const bioRef = useRef(null);
    const portfolioRef = useRef(null);
    const swapsRef = useRef(null);

    useEffect(() => {
        randomizeAccentColors();
    }, []);

    const bioHasOverflow = useHasOverflow(bioRef, Boolean(openSections.bio));
    const portfolioHasOverflow = useHasOverflow(portfolioRef, Boolean(openSections.portfolio));
    const swapsHaveOverflow = useHasOverflow(swapsRef, Boolean(openSections.swaps));

 const { id } = useParams();
const user = createDemoUsers(20).find(u => String(u?.id ?? 1) === id);

const displayName = user?.displayName ?? "displayname";
  const displayHandle = user?.username ?? "usernamehandle";
  const tagNames = normalizeList(user?.tags ?? ["lorem", "ipsum"], ",");
  const imageSources = normalizeList(user?.images ?? imgdebug, /\s+/);
  const displayProfileImage = user?.profileImage ?? "/debug/huh.jpg";
  const displayBannerImage = user?.bannerImage ?? "/debug/banner1.jpg";

  function toggleSection(section) {
    setOpenSections(current => ({
        ...current,
        [section]: !current[section],
    }));
  }

    return (<profile-page>
        <section id="banner" style={{backgroundImage: `url(${displayBannerImage})`}}>

        </section>
        <main >
            <section className="profile-header randomizer">
                <div className="fortheflex">
                    <div className="pfp"><img src={displayProfileImage} alt="pfp" /></div>
                    <div className="profile-details">

                        <div className="row top-row">
                            <Username className="display">{displayName}</Username>
                            <div><FontAwesomeIcon className="fa" icon="fa-solid fa-star"/>
                                4.5</div>
                        </div>

                        <div className="row bottom-row">
                            <Username className="handle">{displayHandle}</Username>
                            <span className="swapslots">0/5 swaps</span>
                        </div>

                    </div>
                </div>
                <div className="buttons">
                    <button>Swap</button>
                    <button style={{ backgroundColor: "black", color: "var(--accent-color)" }}>Report</button>
                </div>
            </section>
            
            <section ref={bioRef} className={`bio randomizer${openSections.bio ? " open" : ""}`}>
                <h2>Bio</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Debitis alias, nihil incidunt et ipsa in ex quo ea possimus facilis ab cupiditate odit asperiores, maiores eius sapiente impedit? Magnam tempore rem ipsa odit nostrum? Vero, eligendi quidem. Eligendi libero minus quaerat veritatis adipisci aliquid vitae ut saepe alias voluptatibus. Reprehenderit in modi asperiores, sunt, fugit pariatur eos odio natus expedita sapiente fuga magnam eius blanditiis, quaerat odit quasi repellendus excepturi nostrum dolorum aspernatur hic beatae? Pariatur doloribus voluptates quo eaque rerum corporis deleniti doloremque a provident ipsa, deserunt dicta nesciunt quis! Nesciunt dignissimos excepturi ipsum ad corrupti fugiat quam adipisci.</p>

               {bioHasOverflow && ( <div className="buttonbg">
                    <button type="button" aria-expanded={Boolean(openSections.bio)} onClick={() => toggleSection("bio")}>
                        {openSections.bio ? "see less" : "see more"}
                    </button></div>)}
            </section>
            <section className="tags randomizer">

                <h2>Tags</h2>
                <Tags className="randomizer">
                    { tagNames.map ((tag, idx) => <SimpleTag className="randomizer" key ={idx}>{tag}</SimpleTag>)}
                </Tags>
            </section>
            <section className="socials randomizer">
                <h2>Socials</h2>
                <ul>
                    <li>the tags next to it</li>
                    <li>will b responsive</li>
                    <li>to this section right here</li>
                    <li>cuz this will be a list of links</li>
                    <li>yeah</li>
                </ul>
            </section>
            <section ref={portfolioRef} className={`portfolio randomizer${openSections.portfolio ? " open" : ""}`}>
                <h2>Portfolio</h2>
                <div className="images">
                    { imageSources.map ((img, idx) => <img key ={idx} src={img}/>)}
                    { imageSources.map ((img, idx) => <img key ={idx} src={img}/>)}
                    { imageSources.map ((img, idx) => <img key ={idx} src={img}/>)}
                    { imageSources.map ((img, idx) => <img key ={idx} src={img}/>)}
                </div>
                {portfolioHasOverflow && (<div className="buttonbg">
                    <button type="button" aria-expanded={Boolean(openSections.portfolio)} onClick={() => toggleSection("portfolio")}>
                        {openSections.portfolio ? "see less" : "see more"}
                    </button>
                </div>
                )}
            </section>
            <section ref={swapsRef} className={`swaps randomizer${openSections.swaps ? " open" : ""}`}>
                <h2>Swapped drawings</h2>
                <div className="images">
                    { imageSources.map ((img, idx) => <img key ={idx} src={img}/>)}
               
                </div>
                {swapsHaveOverflow && (<div className="buttonbg">
                    <button type="button" aria-expanded={Boolean(openSections.swaps)} onClick={() => toggleSection("swaps")}>
                        {openSections.swaps ? "see less" : "see more"}
                    </button>
                    </div>
                    )}
            </section>
        </main>
    </profile-page>)
}