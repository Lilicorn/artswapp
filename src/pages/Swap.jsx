import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Hammer from "hammerjs";
import { useCallback, useEffect, useRef, useState } from "react";
import Card from "../global/card.jsx";
import { createDemoUsers } from "../global/debug.js";
import './swapping.css'
import { randomizeAccentColors } from '../global/display.js';


export default function Swap() {
    const [users] = useState(() => createDemoUsers(20));
    const [nextIndex, setNextIndex] = useState(0);
    const visibleUsers = users.slice(nextIndex, nextIndex + 3);
    const tinderRef = useRef(null);
    const cardStackRef = useRef(null);
    const cardOffsets = useRef(new WeakMap());
    const isLeaving = useRef(false);
    const pendingSwipeCleanup = useRef(null);

    const getStackTransform = useCallback((card, index) => {
        let offset = cardOffsets.current.get(card);

        if (!offset) {
            const direction = Math.round(Math.random()) ? 1 : -1;
            offset = {
                x: Math.random() * 20 * direction,
                y: Math.random() * 20 * direction,
                rotation: Math.random() * 6 - 3
            };
            cardOffsets.current.set(card, offset);
        }

        const frontCard = index === 0;
        const x = frontCard ? 0 : offset.x;
        const y = frontCard ? 0 : offset.y;
        const rotation = frontCard ? 0 : offset.rotation;
        return `scale(${(20 - index) / 20}) translateY(${y}px) translateX(${x}px) rotate(${rotation}deg)`;
    }, []);

    const dismiss = useCallback((direction, options = {}) => {
        const card = options.card || cardStackRef.current?.querySelector("user-card");
        if (!card || isLeaving.current) return;

        isLeaving.current = true;
        card.classList.remove("moving");

        const deltaX = options.deltaX || 0;
        const deltaY = options.deltaY || 0;
        const velocityX = options.velocityX || 0;
        const velocityY = options.velocityY || 0;
        const isButton = options.isButton || false;
        const moveOutWidth = document.body.clientWidth;
        const endX = Math.max(Math.abs(velocityX) * moveOutWidth, moveOutWidth * (isButton ? 1.5 : 1));
        const toX = direction === "love" ? endX : -endX;
        const endY = Math.abs(velocityY) * moveOutWidth;
        const toY = isButton ? -100 : (deltaY > 0 ? endY : -endY) + deltaY;
        const rotation = isButton
            ? (direction === "love" ? -30 : 30)
            : (deltaX * 0.03) * (deltaY / 80);
        const stackTransform = getStackTransform(card, 0);

        void card.offsetWidth;
        let fallbackTimer;

        function cleanup() {
            window.clearTimeout(fallbackTimer);
            card.removeEventListener("transitionend", finishSwipe);
            if (pendingSwipeCleanup.current === cleanup) {
                pendingSwipeCleanup.current = null;
            }
        }

        function finishSwipe(event) {
            if (event && (event.target !== card || event.propertyName !== "transform")) return;
            cleanup();
            isLeaving.current = false;
            console.log({ direction });
            setNextIndex(index => index + 1);
        }

        card.addEventListener("transitionend", finishSwipe);
        fallbackTimer = window.setTimeout(finishSwipe, 1100);
        pendingSwipeCleanup.current = cleanup;
        card.style.transform = `translate(${toX}px, ${toY}px) rotate(${rotation}deg) ${stackTransform}`;
    }, [getStackTransform]);

    useEffect(() => {
        const tinder = tinderRef.current;
        const cardStack = cardStackRef.current;
        if (!tinder || !cardStack) return undefined;

        const cards = Array.from(cardStack.querySelectorAll("user-card"));
        cards.forEach((card, index) => {
            card.style.zIndex = String(3 - index);
            card.style.transform = getStackTransform(card, index);
            card.style.opacity = String((3 - index) / 3);
        });

        const topCard = cards[0];
        if (!topCard) return undefined;

        const updateCardScale = () => {
            if (!cardStack.clientWidth || !cardStack.clientHeight) return;

            const stackStyle = getComputedStyle(cardStack);
            const horizontalPadding = parseFloat(stackStyle.paddingLeft) + parseFloat(stackStyle.paddingRight);
            const availableWidth = cardStack.clientWidth - horizontalPadding;
            const widthScale = availableWidth * 0.9 / topCard.offsetWidth;
            const heightScale = cardStack.clientHeight * 0.8 / topCard.offsetHeight;
            const scale = Math.max(0.5, Math.min(widthScale, heightScale));
            cardStack.style.setProperty("--swipe-card-scale", String(scale));
        };

        updateCardScale();
        window.addEventListener("resize", updateCardScale);

        const hammer = new Hammer(topCard);
        hammer.get("pan").set({ direction: Hammer.DIRECTION_ALL, threshold: 0 });

        const onPan = event => {
            if (isLeaving.current) return;
            topCard.classList.add("moving");
            tinder.classList.toggle("tinder_love", event.deltaX > 0);
            tinder.classList.toggle("tinder_nope", event.deltaX < 0);

            const xMulti = event.deltaX * 0.03;
            const yMulti = event.deltaY / 80;
            const rotation = xMulti * yMulti;
            topCard.style.transform =
                `translate(${event.deltaX}px, ${event.deltaY}px) rotate(${rotation}deg) ${getStackTransform(topCard, 0)}`;
        };

        const resetPan = () => {
            topCard.classList.remove("moving");
            tinder.classList.remove("tinder_love", "tinder_nope");
            if (!isLeaving.current) {
                topCard.style.transform = getStackTransform(topCard, 0);
            }
        };

        const onPanEnd = event => {
            if (isLeaving.current) return;
            resetPan();

            const threshold = window.innerWidth <= 768 ? 100 : 50;
            const keep = Math.abs(event.deltaX) < threshold || Math.abs(event.velocityX) < 0.5;
            if (keep) return;

            dismiss(event.deltaX > 0 ? "love" : "nope", {
                card: topCard,
                deltaX: event.deltaX,
                deltaY: event.deltaY,
                velocityX: event.velocityX,
                velocityY: event.velocityY
            });
        };

        hammer.on("pan", onPan);
        hammer.on("panend", onPanEnd);
        hammer.on("pancancel", resetPan);

        return () => {
            hammer.destroy();
            window.removeEventListener("resize", updateCardScale);
            tinder.classList.remove("tinder_love", "tinder_nope");
            
                randomizeAccentColors();
        };
    }, [dismiss, getStackTransform, nextIndex]);

    useEffect(() => () => {
        pendingSwipeCleanup.current?.();
    }, []);

    return (
        <main id='tinder-main'>

            <div ref={tinderRef} className={`tinder ${visibleUsers.length ? "loaded" : ""}`}>
                <div className="tinder--status">
                    <FontAwesomeIcon className='fa-remove' icon="fa fa-remove" />
                    <FontAwesomeIcon className='fa-heart' icon="fa fa-heart" />
                </div>

                <div id="tinder--cards" ref={cardStackRef}>
                    {visibleUsers.map(user => (
                        <Card key={user.id} user={user} variant="full" />
                    ))}
                </div>

                <div className="tinder--buttons">
                    <button onClick={() => dismiss("nope", { isButton: true })} id="nope"><FontAwesomeIcon className='fa-remove' icon="fa fa-remove" /></button>
                    <button onClick={() => dismiss("love", { isButton: true })} id="love"><FontAwesomeIcon className='fa-heart' icon="fa fa-heart" /></button>
                </div>
            </div>
        </main>
    )
}