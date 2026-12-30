import './logo.css'

export default function Logo({ className = "" }) {
    return (
        <logo-div className={className}>
            <a href="../pages/home.html">
                <div className="logo">
                    <img src="../logo/a1.PNG" id="a1" />
                    <img src="../logo/r.PNG" id="r" />
                    <img src="../logo/t.PNG" id="t" />
                    <img src="../logo/S.PNG" id="S" />
                    <img src="../logo/w.PNG" id="w" />
                    <img src="../logo/a2.PNG" id="a2" />
                    <img src="../logo/p1.PNG" id="p1" />
                    <img src="../logo/p2.PNG" id="p2" />
                </div>
            </a>
        </logo-div>
    )
}