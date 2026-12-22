import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useAiMode } from "../context/aiModeContext.js";
import { profile } from "../data/profile.js";
import { SocialLinks } from "./SocialLinks.jsx";

const MAX_TILT = 14; // degrees
const LIFT_DELAY = 250; // ms
const LIFT_DURATION = 600; // ms, must match the translate/scale transition in index.css
const MAX_LIFT_SCALE = 1.2;

export const ProfileCard = () => {
  const cardRef = useRef(null);
  const liftTimer = useRef(null);
  const liftedAt = useRef(0);
  const hasHoveredLiftedCard = useRef(false);
  const [isLifted, setIsLifted] = useState(false);
  const { aiMode } = useAiMode();

  // Put the card down when AI mode is switched off, so it doesn't reappear lifted later
  if (!aiMode && isLifted) setIsLifted(false);

  const lift = () => {
    clearTimeout(liftTimer.current);
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const offsetX = window.innerWidth / 2 - (rect.left + rect.width / 2);
    const offsetY = window.innerHeight / 2 - (rect.top + rect.height / 2);
    const scale = Math.min(
      MAX_LIFT_SCALE,
      (window.innerHeight * 0.9) / rect.height,
    );

    card.style.setProperty("--lift-x", `${offsetX}px`);
    card.style.setProperty("--lift-y", `${offsetY}px`);
    card.style.setProperty("--lift-scale", scale);
    liftedAt.current = performance.now();
    hasHoveredLiftedCard.current = false;
    setIsLifted(true);
  };

  const drop = () => {
    clearTimeout(liftTimer.current);
    setIsLifted(false);
  };

  useEffect(() => {
    if (!isLifted) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsLifted(false);
    };
    const handleScrollOrResize = () => setIsLifted(false);

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
    };
  }, [isLifted]);

  useEffect(() => () => clearTimeout(liftTimer.current), []);

  const handlePointerMove = (event) => {
    if (!aiMode || event.pointerType !== "mouse") return;

    // The card gliding away fires a pointerleave; only treat it as hovered once it has arrived
    if (isLifted && performance.now() - liftedAt.current > LIFT_DURATION) {
      hasHoveredLiftedCard.current = true;
    }

    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    card.style.setProperty("--rx", `${(0.5 - y) * MAX_TILT}deg`);
    card.style.setProperty("--ry", `${(x - 0.5) * MAX_TILT}deg`);
    card.style.setProperty("--mx", `${x * 100}%`);
    card.style.setProperty("--my", `${y * 100}%`);
  };

  const handlePointerLeave = () => {
    if (!aiMode) return;
    for (const name of ["--rx", "--ry", "--mx", "--my"]) {
      cardRef.current.style.removeProperty(name);
    }
    if (isLifted && hasHoveredLiftedCard.current) drop();
  };

  const handlePhotoEnter = (event) => {
    if (!aiMode || event.pointerType !== "mouse" || isLifted) return;
    liftTimer.current = setTimeout(lift, LIFT_DELAY);
  };

  const handlePhotoLeave = () => {
    clearTimeout(liftTimer.current);
  };

  const handlePhotoClick = () => {
    if (!aiMode) return;
    if (isLifted) drop();
    else lift();
  };

  return (
    <>
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`holo-card ${isLifted ? "is-lifted" : ""}`}
      >
        <div className="holo-shape holo-frame">
          <div className="holo-shape holo-body relative overflow-hidden px-8 pt-10 pb-8 text-center">
            <div
              aria-hidden="true"
              className="absolute -top-36 -left-20 size-72 rounded-full border-2 border-dashed border-sage/30"
            />
            <div
              aria-hidden="true"
              className="absolute top-[58%] -left-44 size-72 rounded-full border-2 border-dashed border-sage/30"
            />

            {/* On desktop the card is sticky, so the photo shrinks with the window height to keep the
                whole card visible. 23rem ≈ the rest of the card plus the sticky offset; raise it if
                the card's text or spacing grows. */}
            <div
              onPointerEnter={handlePhotoEnter}
              onPointerLeave={handlePhotoLeave}
              onClick={handlePhotoClick}
              className="holo-shape holo-photo relative mx-auto aspect-[4/5] w-full max-w-64 overflow-hidden bg-denim [--cut:1.5rem] lg:w-[max(9rem,min(100%,calc((100dvh_-_23rem)*0.8)))]"
            >
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="size-full object-cover"
                />
              ) : (
                <span className="flex size-full items-center justify-center text-7xl font-extrabold text-white/90">
                  {profile.initials}
                </span>
              )}
            </div>

            <h2 className="relative mt-8 text-3xl font-bold tracking-tight">
              {profile.name}
            </h2>

            <p className="relative mx-auto mt-8 max-w-64 text-white/70">
              "{profile.shortBio}"
            </p>

            <SocialLinks
              className="relative mt-8 justify-center"
              linkClassName="text-sage hover:text-olive"
            />

            <div aria-hidden="true" className="holo-shine" />
            <div aria-hidden="true" className="holo-glare" />
          </div>
        </div>
      </div>

      {/* Portal: the card's transform/filter would otherwise contain this fixed element */}
      {aiMode &&
        createPortal(
          <div
            aria-hidden="true"
            onClick={drop}
            className={`fixed inset-0 z-40 bg-ink/50 backdrop-blur-md transition-opacity duration-500 ${
              isLifted ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          />,
          document.body,
        )}
    </>
  );
};
