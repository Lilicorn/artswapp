export const imgdebug = ["/debug/car.jpg", "/debug/huh.jpg", "/debug/letöltés.jpg"]

export function createDemoUsers(count) {
    return Array.from({ length: count }, (_, index) => ({
        id: index + 1,
        displayName: "displaynamethats20__",
        username: `artist${index + 1}_25charactersaaaugh`,
        profileImage: null,
        tags: ["lorem", "ipsum", "dolor", "sit"],
        images: imgdebug.map(image => "../debug/" + image),
        profileHref: "/profile/" + "?embed=1",
        
    }));
}

export function createDemoUsers2(count) {
    return Array.from({ length: count }, (_, index) => ({
        displayName: "displayname",
        username: `artist${index + 1}_user`,
        profileImage: null,
        tags: ["lorem", "ipsum", "dolor", "sit"],
        images: imgdebug.map(image => "../debug/" + image),
        profileHref: "/auction/" + "?embed=1",
        auction: {
            endsAt: Date.now() + 1000 * 60 * 45 // pl. 45 perc múlva jár le
        }
    }));
}