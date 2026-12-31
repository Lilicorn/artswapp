import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Tags from "../global/Tags"
import Username from "../global/Username"
import SimpleTag from "../global/Tag.jsx"
import { randomizeAccentColors } from "../global/display.js"
import './auction.css'

export default function Auction({ auction }){
    const imageSectionRef = useRef(null);
    const [sectionHeight, setSectionHeight] = useState(null);

    useEffect(() => {
        randomizeAccentColors();
    }, []);

    useLayoutEffect(() => {
        const section = imageSectionRef.current;
        if (!section) return undefined;

        const observer = new ResizeObserver(() => {
            const nextHeight = Math.ceil(section.getBoundingClientRect().height);
            setSectionHeight(currentHeight => currentHeight === nextHeight ? currentHeight : nextHeight);
        });
        const image = section.querySelector("img");

        observer.observe(section);
        if (image) observer.observe(image);

        return () => observer.disconnect();
    }, [auction.image]);

    function openHostProfile(event) {
        const button = event.currentTarget;
        button.dispatchEvent(new CustomEvent("open-a-profile", {
            bubbles: true,
            composed: true,
            detail: {
                url: auction.host.profileHref,
                name: auction.host.displayName,
                color: getComputedStyle(button).getPropertyValue("--accent-color").trim()
            }
        }));
    }

    return (
        <main id="auction-main">
        <h3>{auction.host.displayName}'s Auction:</h3>
        <h1>{auction.title}</h1>

        <div
            id="wrap"
            style={sectionHeight === null ? undefined : { "--section-height": `${sectionHeight}px` }}
        >
            <section className="randomizer" ref={imageSectionRef}>
                    <img src={auction.image} alt={`${auction.title} artwork`} />
            </section>
            <aside id="data" className="randomizer">
                {auction.showAutoBuy && <button className="randomizer" type="button">Auto-Buy</button>}
                <button className="randomizer" type="button">Bid</button>
                <p className="timer">{auction.timeRemaining}</p>
                <div id="bids">
                    {auction.bids.length ? auction.bids.map(bid => (
                        <div key={bid.id}>
                            <img className="nav-pfp" src={bid.profileImage} alt="" />
                            <Username>{bid.username}</Username>
                            <span>{bid.amount} {bid.currency}</span>
                        </div>
                    )) : (
                        <div className="no-bids">
                            <Username><i>No bids yet.</i></Username>
                            <span>-</span>
                        </div>
                    )}
                </div>
            </aside>
        </div>
        <section id="hostprofile" className="randomizer">
            <div>
            <h2>Hosted by:</h2>
            <img className="nav-pfp" src={auction.host.profileImage} alt="" />
            <Username>{auction.host.displayName}</Username>
            </div>
            <button type="button" onClick={openHostProfile}>View Profile</button>
        </section>
        <section id="description" className="randomizer">
                <h2>Description</h2>
                <p>{auction.description}</p>
        </section>
        <Tags className="randomizer">
            <h2>Tags</h2>
            {auction.tags.map(tag => <SimpleTag className="randomizer" key={tag}>{tag}</SimpleTag>)}
        </Tags>

    </main>
    )
}