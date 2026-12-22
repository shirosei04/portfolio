import { useEffect, useRef, useState } from "react";
import "./alien.css";

const PIXEL = 8;
const SPRITE_WIDTH = 16;
const SPRITE_HEIGHT = 18;
const NAME = "CLAUDE";
const FIRST_VISIT_DELAY = 6000; // ms; after the boot sequence has finished
const VISIT_DURATION = [3000, 5000];
const GAP_BETWEEN_VISITS = [200, 600];
const GREETING_CHANCE = 0.5;
const GREETINGS = ["hi!", "beep boop", "o/", "👀", "✨"];

// Rotation points the alien's "up" diagonally into the screen from each corner.
// No bottom-right: the feed button sits there.
const CORNERS = {
  bottomLeft: { left: 0, top: "100%", rotate: 45 },
  topLeft: { left: 0, top: 0, rotate: 135 },
  topRight: { left: "100%", top: 0, rotate: -135 },
};

// Sprite art: these hex values are an exception to the theme-token rule
const COLORS = {
  b: "#d97757",
  d: "#b5583c",
  s: "#b5583c",
  t: "#f5d77a",
  p: "#f4a7b0",
  m: "#5a2a1e",
  E: "#1b1f2e",
  h: "#ffffff",
  g: "#cfe3f1",
  G: "#8fb3cc",
  i: "#142235",
};
const TAG_COLOR = "#fff4e6";
const TAG_TEXT_COLOR = "#1b1f2e";

const BODY = [
  ".....gggggg.....",
  "...gghhiiiigg...",
  "..ghiitiitiiig..",
  ".ghiiisiisiiiig.",
  ".giiibbbbbbiiig.",
  ".gibbbbbbbbbbig.",
  ".gbbbbbbbbbbbbg.",
  ".gbbbbbbbbbbbbg.",
  ".gbpbbbmmbbbpbg.",
  "..GGGGGGGGGGGG..",
  "..bbbbbbbbbbbb..",
  ".bbbbbbbbbbbbbb.",
  ".bbbbbbbbbbbbbb.",
  ".bbbbbbbbbbbbbb.",
  ".bbbbbbbbbbbbbb.",
  "..bbbbbbbbbbbb..",
  "..dbbbbbbbbbbd..",
  "...dd......dd...",
];

const EYES = [
  ...Array(6).fill("................"),
  "....hE....hE....",
  "....EE....EE....",
];

const random = (min, max) => min + Math.random() * (max - min);
const pick = (items) => items[Math.floor(Math.random() * items.length)];

// Merge horizontal runs of the same color into one <rect> each
const toRects = (rows) =>
  rows.flatMap((row, y) => {
    const rects = [];
    let x = 0;
    while (x < row.length) {
      const key = row[x];
      let width = 1;
      while (row[x + width] === key) width++;
      if (key !== ".") rects.push({ x, y, width, color: COLORS[key] });
      x += width;
    }
    return rects;
  });

const BODY_RECTS = toRects(BODY);
const EYE_RECTS = toRects(EYES);

const Pixels = ({ rects, className }) => (
  <g className={className}>
    {rects.map(({ x, y, width, color }) => (
      <rect
        key={`${x}-${y}`}
        x={x}
        y={y}
        width={width}
        height={1}
        fill={color}
      />
    ))}
  </g>
);

// In the top corners the alien is upside down, so the tag is turned to stay readable
const AlienSprite = ({ flipTag }) => (
  <svg
    viewBox={`0 0 ${SPRITE_WIDTH} ${SPRITE_HEIGHT}`}
    width={SPRITE_WIDTH * PIXEL}
    height={SPRITE_HEIGHT * PIXEL}
    shapeRendering="crispEdges"
  >
    <Pixels rects={BODY_RECTS} />
    <Pixels rects={EYE_RECTS} className="alien-eyes" />
    <g transform={flipTag ? "rotate(180 8 13)" : undefined}>
      <rect x={2.5} y={11.5} width={11} height={3} rx={0.4} fill={TAG_COLOR} />
      <text
        x={8}
        y={13.6}
        textAnchor="middle"
        fontSize={2}
        fontWeight={800}
        fontFamily="ui-monospace, monospace"
        letterSpacing={0.15}
        fill={TAG_TEXT_COLOR}
      >
        {NAME}
      </text>
    </g>
  </svg>
);

export const ClaudeAlien = () => {
  const [visit, setVisit] = useState(null);
  const [isStartled, setIsStartled] = useState(false);
  const hasVisited = useRef(false);
  const lastCorner = useRef(null);

  useEffect(() => {
    if (visit) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const delay = hasVisited.current
      ? random(...GAP_BETWEEN_VISITS)
      : FIRST_VISIT_DELAY;
    const timer = setTimeout(() => {
      hasVisited.current = true;
      const corner = pick(
        Object.keys(CORNERS).filter((name) => name !== lastCorner.current),
      );
      lastCorner.current = corner;
      setIsStartled(false);
      setVisit({
        id: Date.now(),
        corner,
        duration: Math.round(random(...VISIT_DURATION)),
        greeting: Math.random() < GREETING_CHANCE ? pick(GREETINGS) : null,
      });
    }, delay);

    return () => clearTimeout(timer);
  }, [visit]);

  if (!visit) return null;

  const { left, top, rotate } = CORNERS[visit.corner];

  return (
    <div
      aria-hidden="true"
      className="alien-anchor"
      style={{
        left,
        top,
        rotate: `${rotate}deg`,
        "--counter-rotate": `${-rotate}deg`,
        "--visit-duration": `${visit.duration}ms`,
      }}
    >
      <div
        key={visit.id}
        className={`alien-body ${isStartled ? "is-startled" : ""}`}
        onPointerDown={() => setIsStartled(true)}
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) setVisit(null);
        }}
      >
        {isStartled ? (
          <span className="alien-bubble is-startled">!</span>
        ) : (
          visit.greeting && (
            <span className="alien-bubble">{visit.greeting}</span>
          )
        )}
        <AlienSprite flipTag={Math.abs(rotate) > 90} />
      </div>
    </div>
  );
};
