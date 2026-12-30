import { useLayoutEffect, useRef } from "react";

export default function AppUsername({ children, className = "", style}) {
    const usernameRef = useRef(null);
    const textRef = useRef(null);

    useLayoutEffect(() => {
        const username = usernameRef.current;
        const text = textRef.current;
        if (!username || !text) return;

        const fitText = () => {
            username.classList.remove("app-username--wrapped");
            text.style.removeProperty("font-size");

            const baseSize = Number.parseFloat(getComputedStyle(text).fontSize);
            const availableWidth = username.clientWidth;
            if (!baseSize || availableWidth <= 0 || !text.textContent) return;
            if (username.scrollWidth <= availableWidth) return;

            const minSize = Math.min(
                baseSize,
                Number.parseFloat(getComputedStyle(username).getPropertyValue("--app-username-min-size")) || 10
            );

            text.style.fontSize = `${minSize}px`;
            if (username.scrollWidth > availableWidth) {
                username.classList.add("app-username--wrapped");
                return;
            }

            let low = minSize;
            let high = baseSize;
            while (high - low > 0.1) {
                const middle = (low + high) / 2;
                text.style.fontSize = `${middle}px`;
                if (username.scrollWidth <= availableWidth) low = middle;
                else high = middle;
            }

            text.style.fontSize = `${low}px`;
        };

        let fitFrame;
        const scheduleFit = () => {
            if (fitFrame !== undefined) return;
            fitFrame = window.requestAnimationFrame(() => {
                fitFrame = undefined;
                fitText();
            });
        };

        const mutationObserver = new MutationObserver(scheduleFit);
        mutationObserver.observe(username, {
            childList: true,
            characterData: true,
            subtree: true
        });

        const resizeObserver = typeof ResizeObserver !== "undefined"
            ? new ResizeObserver(scheduleFit)
            : null;
        resizeObserver?.observe(username);
        window.addEventListener("resize", scheduleFit);
        fitText();

        return () => {
            mutationObserver.disconnect();
            resizeObserver?.disconnect();
            if (fitFrame !== undefined) window.cancelAnimationFrame(fitFrame);
            window.removeEventListener("resize", scheduleFit);
        };
    }, [children, className, style]);

    return (
        <username-div className={className} ref={usernameRef}>
            <span className="app-username-text" ref={textRef}>{children}</span>
        </username-div>
    );
}
