import { useEffect } from "react"
import Divider from "./../global/Divider.jsx"
import Card from "../global/card.jsx"
import { createDemoUsers, createDemoUsers2 } from "../global/debug.js"
import { randomizeAccentColors } from "../global/display.js"

export default function Home() {
    // if (loading) return <Loading />;

    useEffect(() => {
        randomizeAccentColors()
    }, [])

    return (

        <main>
            <title>hello?</title>

            <h1>Welcome back, user!</h1>

            <Divider />

            <section>
                <h2>Recommended Users</h2>
                <div id="recommendedusers" className="card-grid">
                    {
                        createDemoUsers(20).map((user, idx) => (
                            <Card user={user} key={idx} variant="compact" />
                        ))
                    }
                </div>
            </section>

            <Divider />

            <section>
                <h2>Auctions</h2>
                <div id="recommendedusers" className="card-grid">
                    {
                        createDemoUsers2(20).map((user, idx) => (
                            <Card user={user} key={idx} variant="compact" />
                        ))
                    }
                </div>
            </section>
        </main>
    )
}