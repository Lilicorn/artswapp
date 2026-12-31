const demoBidCount = Math.floor(Math.random() * 20);
const demoHost = {
    id: 67,
    displayName: "displaynamethats20__",
    username: "artist67_25charactersaaugh",
    profileImage: "/debug/huh.jpg",
    profileHref: "/profile/67/artist67_25charactersaaugh?embed=1"
};

export const demoAuction = {
    title: "hi pls buy this",
    image: "/debug/huh.jpg",
    timeRemaining: "00:00",
    host: demoHost,
    description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Debitis consequatur sunt ea magni obcaecati modi suscipit doloremque esse quam ex! Iste tempore distinctio modi nobis laborum facere reprehenderit similique! Beatae fugit odit facilis deleniti provident iusto quis consequatur culpa voluptas excepturi? Fuga porro quae iure architecto eligendi vel repellat aliquid consequatur ipsa corrupti harum et quaerat culpa sed dolorum illo numquam eveniet commodi, non provident laudantium. Sunt ullam, ratione recusandae officiis consectetur ea nostrum asperiores laborum natus saepe. Fugit aliquid odio, corrupti aliquam quisquam suscipit pariatur inventore iusto a nobis. Deserunt commodi quidem enim, doloremque animi laborum dolore porro temporibus!",
    tags: ["cooltag"],
    showAutoBuy: Math.random() > 0.5,
    bids: Array.from({ length: demoBidCount }, (_, index) => ({
        id: index + 1,
        username: "user1",
        profileImage: "/debug/huh.jpg",
        amount: 15,
        currency: "EUR"
    }))
};
