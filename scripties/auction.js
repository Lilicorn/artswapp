
const wrap = document.querySelector("#wrap");
const section = wrap.querySelector("section");

function updateSectionHeight() {
    if (!wrap || !section) return;

    wrap.style.setProperty(
        "--section-height",
        `${Math.ceil(section.getBoundingClientRect().height)}px`
    );
}

if (wrap && section) {
    const observer = new ResizeObserver(updateSectionHeight);
    observer.observe(section);
    observer.observe(section.querySelector("img") ?? section);
    updateSectionHeight();
}

// view profile button
const user = {
        displayName: "displaynamethats20__",
        username: `artist67_25charactersaaugh`,
        profileImage: null,
        tags: ["lorem", "ipsum", "dolor", "sit"],
        images: "",
        profileHref: "../pages/profile.html" + "?embed=1",
        
    }

const profbutton = document.querySelector("#hostprofile>button")
profbutton.addEventListener("click", () => {
                profbutton.dispatchEvent(new CustomEvent("open-a-profile", {
                    bubbles: true,
                    composed: true,
                    detail: {
                        url: user.profileHref,
                        name: user.displayName,
                        color: getComputedStyle(profbutton).getPropertyValue("--accent-color").trim()
                    }
                }));
            });


// simulation

if(Math.random() > 0.5){
    const aside = document.querySelector("aside");
    const ref = document.querySelector("aside>.timer");
    const autobuy = document.createElement("button");
    autobuy.innerHTML = "Auto-Buy";
    autobuy.classList.add("randomizer")
    aside.insertBefore(autobuy, ref);
}

let r = Math.random()*20;
const bidList = document.querySelector("#bids");
if(r >= 1){
    for(let i = 1; i < r; i++){
    bidList.innerHTML += '<div><img class="nav-pfp"></img><app-username>user1</app-username><span>15 EUR</span></div>';
    document.querySelector("tags").innerHTML += '<tag class="randomizer">cooltag</tag>';
    }
}
else{
    bidList.innerHTML += '<div style="color:grey;"><app-username><i>No bids yet.</i></app-username><span>-</span></div>';
    document.querySelector("tags").innerHTML += '<tag class="randomizer">cooltag</tag>';

}

/* !!!!! */
colorrandomizer(); 