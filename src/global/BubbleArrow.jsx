import './arrow.css'
export default function BubbleArrow({ className = "" }) {
    return (

        <arrow-div className={className}>
            <svg viewBox="0 0 200 200" aria-hidden="true">
                <path className="fill" d="M 135 10 L 55 10 L 20 85 L 65 95 L 42 178 L 155 90 L 115 80 Z" />

                <path className="outline-top" d="M 135 10 L 55 10" />

                <path className="outline" d="M 135 10 L 115 80 L 155 90 L 42 178 L 65 95 L 20 85 L 55 10" />
            </svg>
        </arrow-div>
    )
}