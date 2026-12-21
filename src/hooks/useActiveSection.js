import { useEffect, useState } from "react";

// A section counts as active once its top passes this line (fraction of the viewport height)
const ACTIVATION_LINE = 0.4;

/**
 * Returns the id of the section currently being read. `ids` must be in page order.
 * Sections in between (e.g. one without a nav link) keep the previous id active.
 */
export const useActiveSection = (ids) => {
  const [activeId, setActiveId] = useState(ids[0]);
  const idsKey = ids.join(",");

  useEffect(() => {
    const sectionIds = idsKey.split(",");
    let frameId = 0;

    const update = () => {
      frameId = 0;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;

      // The last section is often too short to reach the line, so the page bottom selects it
      if (atBottom) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      const line = window.innerHeight * ACTIVATION_LINE;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) {
          current = id;
        }
      }
      setActiveId(current);
    };

    const handleScroll = () => {
      if (!frameId) frameId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [idsKey]);

  return activeId;
};
