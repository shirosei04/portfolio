import { lazy, Suspense } from "react";
import { About } from "./components/About.jsx";
import { Contact } from "./components/Contact.jsx";
import { Experience } from "./components/Experience.jsx";
import { Footer } from "./components/Footer.jsx";
import { Hero } from "./components/Hero.jsx";
import { Navbar } from "./components/Navbar.jsx";
import { ScrollFade } from "./components/ScrollFade.jsx";
import { ProfileCard } from "./components/ProfileCard.jsx";
import { Projects } from "./components/Projects.jsx";
import { ThemeToggle } from "./components/ThemeToggle.jsx";
import { useAiMode } from "./context/aiModeContext.js";
import { useTheme } from "./context/themeContext.js";

const BootSequence = lazy(() =>
  import("./components/ai/BootSequence.jsx").then((module) => ({
    default: module.BootSequence,
  })),
);
const PixelCat = lazy(() =>
  import("./components/ai/PixelCat.jsx").then((module) => ({
    default: module.PixelCat,
  })),
);
const SpaceField = lazy(() =>
  import("./components/ai/SpaceField.jsx").then((module) => ({
    default: module.SpaceField,
  })),
);
const ClaudeAlien = lazy(() =>
  import("./components/ai/ClaudeAlien.jsx").then((module) => ({
    default: module.ClaudeAlien,
  })),
);
const CursorTrail = lazy(() =>
  import("./components/ai/CursorTrail.jsx").then((module) => ({
    default: module.CursorTrail,
  })),
);
const FallingShapes = lazy(() =>
  import("./components/FallingShapes.jsx").then((module) => ({
    default: module.FallingShapes,
  })),
);

export const App = () => {
  const { aiMode, isBooting, finishBoot } = useAiMode();
  const { theme } = useTheme();

  return (
    <div id="top">
      <Suspense fallback={null}>
        {aiMode ? (
          <>
            <SpaceField />
            <CursorTrail />
            <ClaudeAlien />
            <PixelCat />
          </>
        ) : (
          // Remount on theme change: the canvas reads the palette once, on mount
          <FallingShapes key={theme} />
        )}
      </Suspense>
      {isBooting && (
        <Suspense fallback={<div className="fixed inset-0 z-[60] bg-black" />}>
          <BootSequence onDone={finishBoot} />
        </Suspense>
      )}

      <ScrollFade />
      <ThemeToggle />
      <Navbar />

      <div className="mx-auto max-w-6xl px-6 pt-12 md:pr-32 lg:grid lg:grid-cols-[22rem_1fr] lg:gap-16">
        <aside className="relative z-[45] lg:sticky lg:top-12 lg:self-start">
          <ProfileCard />
        </aside>

        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Contact />
        </main>
      </div>

      <Footer />
    </div>
  );
};
