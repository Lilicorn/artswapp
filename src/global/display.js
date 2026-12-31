export const navigationLinks = [
    ["Home", "/home"],
    ["Swapping", "/swapping"],
    ["Auctions", "/auctions"],
    ["Events", "/events"],
];

let previousColors = [];

export function randomizeAccentColors() {
    const colors = ["#ff4a6f", "#ff924a", "#7fd01c", "#4acfff", "#ad2dcd", "#ff69b4"];
    const targets = [...document.querySelectorAll(".randomizer"), document.body];

    for (const target of targets) {
        const availableColors = colors
            .map((_, index) => index)
            .filter((index) => !previousColors.includes(index));
        const randomIndex = availableColors[Math.floor(Math.random() * availableColors.length)];

        previousColors.push(randomIndex);
        if (previousColors.length > 2) previousColors.shift();
        target.style.setProperty("--accent-color", colors[randomIndex]);
    }
}

function openOverlayFrame({ url, title, color }) {
    if (!url) return;

    const frame = document.createElement("app-iframe");
    frame.setAttribute("src", url);
    frame.setAttribute("title", title);
    if (color) frame.setAttribute("framecolor", color);
    document.body.appendChild(frame);
}

export function installDisplayEffects() {
    const currentTitle = document.title;
    const flicker = ["♡︎⁠ ", "♥︎ "];
    let flickerIndex = 0;
    const titleInterval = window.setInterval(() => {
        document.title = flicker[flickerIndex] + currentTitle;
        flickerIndex = (flickerIndex + 1) % flicker.length;
    }, 1000);

    const isEmbedded = new URLSearchParams(window.location.search).has("embed");
    if (isEmbedded) document.body.classList.add("embed-mode");

    const onOpenProfile = (event) => {
        const { url, name, color } = event.detail ?? {};
        openOverlayFrame({ url, title: name ? `${name}'s profile` : "Profile", color });
    };

    const onOpenAuction = (event) => {
        const { url, name, color } = event.detail ?? {};
        openOverlayFrame({ url, title: name ? `${name}'s auction` : "Auction", color });
    };

    const onMessage = (event) => {
        if (event.data !== "artswapp-sign-in-complete") return;

        const signInFrame = [...document.querySelectorAll("app-iframe")].find((appFrame) =>
            appFrame.getAttribute("title") === "Sign in" &&
            appFrame.shadowRoot?.querySelector("iframe")?.contentWindow === event.source
        );
        if (!signInFrame) return;

        signInFrame.remove();
        window.location.href = "profile.html";
    };

    const onSignOut = (event) => {
        const link = event.target instanceof Element ? event.target.closest("#sign-out-link") : null;
        if (!link) return;

        event.preventDefault();
        const signInFrame = document.createElement("app-iframe");
        signInFrame.setAttribute("src", link.href);
        signInFrame.setAttribute("title", "Sign in");
        signInFrame.setAttribute("frameless", "");
        signInFrame.style.setProperty("--app-iframe-horizontal-inset", "max(8px, 2vw)");
        document.body.appendChild(signInFrame);
    };

    document.body.addEventListener("open-a-profile", onOpenProfile);
    document.body.addEventListener("open-an-auction", onOpenAuction);
    window.addEventListener("message", onMessage);
    document.addEventListener("click", onSignOut);

    return () => {
        window.clearInterval(titleInterval);
        if (document.title.startsWith(flicker[0]) || document.title.startsWith(flicker[1])) {
            document.title = currentTitle;
        }
        if (isEmbedded) document.body.classList.remove("embed-mode");
        document.body.removeEventListener("open-a-profile", onOpenProfile);
        document.body.removeEventListener("open-an-auction", onOpenAuction);
        window.removeEventListener("message", onMessage);
        document.removeEventListener("click", onSignOut);
    };
}
