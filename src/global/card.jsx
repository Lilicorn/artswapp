import { useEffect, useRef, useState } from "react";
import Username from './Username.jsx'
import Tags from './Tags.jsx'
import SimpleTag from './Tag.jsx'
import './card.css'
import { normalizeList } from "./normalizer.js";

function formatRemaining(endsAt) {
  const target = typeof endsAt === "number" ? endsAt : new Date(endsAt).getTime();
  const diff = target - Date.now();

  if (Number.isNaN(diff) || diff <= 0) return "Auction ended";

  const totalSec = Math.floor(diff / 1000);
  const hours = Math.floor(totalSec / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  return [hours, minutes, seconds]
    .map(value => String(value).padStart(2, "0"))
    .join(":");
}

export default function Card({
  user = {},
  variant = "compact"
}) {
  const cardRef = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [timerText, setTimerText] = useState("");

  const cardVariant = variant === "full" ? "full" : "compact";
  const displayName = user.displayName ?? "displayname";
  const displayHandle = user.username ?? "usernamehandle";
  const tagNames = normalizeList(user.tags ?? [], ",");
  const imageSources = normalizeList(user.images ?? [], /\s+/);
  const displayProfileImage = user.profileImage ?? "/debug/huh.jpg";
  const profileId = user.id ?? 1;
  const displayProfileHref = `/profile/${encodeURIComponent(profileId)}/${encodeURIComponent(displayHandle)}?embed=1`;
  const isAuction = Boolean(user.auction?.endsAt);
  const auctionEndsAt = user.auction?.endsAt ?? Date.now();

  useEffect(() => {
    if (!isAuction || !auctionEndsAt) {
      setTimerText("");
      return;
    }

    const updateTimer = () => {
      setTimerText(`⏳ ${formatRemaining(auctionEndsAt)}`);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [isAuction, auctionEndsAt]);

  function dispatchCardEvent(name, detail) {
    const card = cardRef.current;
    if (!card) return;

    const color = getComputedStyle(card)
      .getPropertyValue("--accent-color")
      .trim();

    card.dispatchEvent(
      new CustomEvent(name, {
        bubbles: true,
        composed: true,
        detail: { ...detail, color },
      }),
    );
  }

  function handleCardClick(event) {
    if (
      event.nativeEvent.detail === 0 ||
      cardVariant !== "compact" ||
      (event.target instanceof Element && event.target.closest("button"))
    ) {
      return;
    }

    setExpanded(value => !value);
  }

  function handleButtonClick() {
    if (isAuction) {
      dispatchCardEvent("open-an-auction", {
        url: user.auction?.href || displayProfileHref,
        name: displayName,
      });
    } else if (displayProfileHref) {
      dispatchCardEvent("open-a-profile", {
        url: displayProfileHref,
        name: displayName,
      });
    }
  }

  return (
    <user-card
      ref={cardRef}
      className={[
        "card",
        `card--${cardVariant}`,
        expanded ? "card--expanded" : "",
        "randomizer"
      ].filter(Boolean).join(" ")
      
    }
      onClick={handleCardClick}
    >
      <div
        className="cardimage"
        style={isAuction ? { overflow: "hidden" } : undefined}
      >
        {imageSources.map((source, index) => (
          <img
            key={`${source}-${index}`}
            src={source}
            alt={`${displayName}'s art`}
            draggable={false}
          />
        ))}
      </div>

      <div className="cardcaption">
        <Username className="display">{displayName}</Username>

        {displayHandle && (
          <Username className="cardhandle handle">
            {displayHandle}
          </Username>
        )}

        {isAuction ? (
          <div className="cardauctiontimer">
            <span className="cardtimervalue">{timerText}</span>
          </div>
        ) : (
          <Tags>
            {tagNames.length > 0 && (
              <span className="cardtaglabel">
                {user.tagsLabel || "Because you're interested in:"}
              </span>
            )}
            <div className="cardtagitems">
              {tagNames.map((tagName, index) => (
                <SimpleTag key={`${tagName}-${index}`}>{tagName}</SimpleTag>
              ))}
            </div>
          </Tags>
        )}

        <div className="cardpfp">
          {displayProfileImage && (
            <img src={displayProfileImage} alt="" />
          )}
        </div>
      </div>

      <button type="button" onClick={handleButtonClick}>
        {isAuction ? "View Auction" : "View Profile"}
      </button>
    </user-card>
  );
}