import React, { useRef, useEffect, useState } from "react";

/**
 * AnimatedTextReveal
 *
 * This component animates the reveal of a given text word by word as the user
 * scrolls the page. Words start blurred and transparent, then fade into
 * focus and full opacity based on the scroll progress. The component stays
 * sticky at the top of the viewport while the animation plays, so the user
 * sees the reveal unfold as they scroll down the page.
 *
 * Props:
 *  - text (string): the text to display and animate. Words are split on spaces.
 *  - color (string): CSS color for the text. Defaults to inherit.
 *  - fontSize (string): CSS font‐size (e.g. "2rem"). Defaults to inherit.
 *  - fontFamily (string): CSS font‐family. Defaults to inherit.
 *  - align (string): text alignment: "left", "center", or "right". Defaults to "left".
 *  - initialBlur (number): maximum blur (in pixels) at the start of the animation.
 *      Words will gradually sharpen from this value down to 0.
 *      Default: 10.
 *  - initialOpacity (number): starting opacity (0 to 1). Default: 0.
 *  - fadeDuration (number): length of the fade for each word in scroll progress units
 *      (0–1). Higher values spread the fade over a longer distance. Default: 0.2.
 *  - fadeDelay (number): additional scroll progress delay between word reveals.
 *      Each subsequent word waits this fraction of scroll progress before starting.
 *      Default: 0.05.
 *  - fullRevealDistance (number): scroll distance in pixels over which the entire
 *      animation plays. Increase for a slower reveal. Default: 400.
 *  - stickyTop (string|number): top offset (in CSS units) for the sticky positioning.
 *      Default: "20vh" (20% of viewport height).
 *  - className (string): additional class names applied to the container.
 *  - style (object): additional styles applied to the container.
 *
 * Usage:
 *
 * <AnimatedTextReveal
 *   text="Hello world this is an animated reveal"
 *   color="#000"
 *   fontSize="3rem"
 *   align="center"
 *   initialBlur={12}
 *   initialOpacity={0}
 *   fadeDuration={0.3}
 *   fadeDelay={0.07}
 *   fullRevealDistance={500}
 *   stickyTop="15vh"
 * />
 */
export default function AnimatedTextReveal({
  text,
  color,
  fontSize,
  fontFamily,
  align = "left",
  initialBlur = 10,
  initialOpacity = 0,
  fadeDuration = 0.2,
  fadeDelay = 0.05,
  fullRevealDistance = 400,
  stickyTop = "20vh",
  className = "",
  style = {},
}) {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Update scroll progress relative to fullRevealDistance when the page scrolls.
  useEffect(() => {
    function handleScroll() {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // When the top of the container enters the viewport bottom,
      // progress is 0. When scrolled by fullRevealDistance pixels, progress is 1.
      const windowHeight = window.innerHeight;
      // Distance from bottom of viewport to top of element
      const offset = windowHeight - rect.top;
      const progress = Math.min(
        1,
        Math.max(0, offset / fullRevealDistance)
      );
      setScrollProgress(progress);
    }
    // Initial calculation
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [fullRevealDistance]);

  // Split the text into words. Use regex to preserve punctuation as separate tokens.
  const words = React.useMemo(() => {
    // If no text provided, return empty array
    if (!text) return [];
    // Split on spaces but keep punctuation with preceding word for better aesthetics
    return text.split(/\s+/g);
  }, [text]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        position: "sticky",
        top: stickyTop,
        display: "block",
        width: "100%",
        overflow: "hidden",
        color: color,
        fontSize: fontSize,
        fontFamily: fontFamily,
        textAlign: align,
        ...style,
      }}
    >
      {words.map((word, index) => {
        // For each word, delay its start by index * fadeDelay.
        const start = index * fadeDelay;
        const end = start + fadeDuration;
        // Normalize progress: 0 at start, 1 at end
        let progress = (scrollProgress - start) / (end - start);
        progress = Math.min(1, Math.max(0, progress));
        // Compute blur and opacity values
        const blur = initialBlur * (1 - progress);
        const opacity = initialOpacity + progress * (1 - initialOpacity);
        return (
          <span
            key={index}
            style={{
              display: "inline-block",
              marginRight: "0.25em",
              filter: `blur(${blur}px)`,
              opacity: opacity,
              transition: "filter 0.1s linear, opacity 0.1s linear",
              willChange: "filter, opacity",
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
}