"use client";

import {
  CSSProperties,
  PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { researchFindings } from "./content";

const transitionDuration = 650;
const autoplayDelay = 6200;

type Direction = "next" | "previous";

function ResearchCard({
  finding,
  className,
  style,
}: {
  finding: (typeof researchFindings)[number];
  className: string;
  style?: CSSProperties;
}) {
  return (
    <article className={`research-card ${className}`} style={style}>
      <span>{finding.source}</span>
      <h3>{finding.title}</h3>
      <p>{finding.body}</p>
      <a href={finding.href} target="_blank" rel="noreferrer">
        Read the study <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}

export function ResearchCarousel() {
  const stageRef = useRef<HTMLDivElement>(null);
  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragStartRef = useRef(0);
  const [index, setIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<Direction>("next");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => () => {
    if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
  }, []);

  const showSlide = useCallback((nextIndex: number, nextDirection: Direction) => {
    if (isTransitioning || nextIndex === index) return;

    if (prefersReducedMotion) {
      setIndex(nextIndex);
      setPreviousIndex(null);
      return;
    }

    setDirection(nextDirection);
    setPreviousIndex(index);
    setIndex(nextIndex);
    setIsTransitioning(true);

    if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
    transitionTimerRef.current = setTimeout(() => {
      setPreviousIndex(null);
      setIsTransitioning(false);
    }, transitionDuration);
  }, [index, isTransitioning, prefersReducedMotion]);

  const move = useCallback((step: number) => {
    const nextIndex = (index + step + researchFindings.length) % researchFindings.length;
    showSlide(nextIndex, step > 0 ? "next" : "previous");
  }, [index, showSlide]);

  useEffect(() => {
    if (prefersReducedMotion || isHovering || isFocused || isDragging || isTransitioning) {
      return;
    }

    const timer = window.setTimeout(() => move(1), autoplayDelay);
    return () => window.clearTimeout(timer);
  }, [index, isDragging, isFocused, isHovering, isTransitioning, move, prefersReducedMotion]);

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (isTransitioning || (event.target as HTMLElement).closest("a, button")) return;
    dragStartRef.current = event.clientX;
    setDragOffset(0);
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!isDragging) return;
    const width = stageRef.current?.offsetWidth || 1;
    const nextOffset = Math.max(-width * .45, Math.min(width * .45, event.clientX - dragStartRef.current));
    setDragOffset(nextOffset);
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    if (!isDragging) return;
    const width = stageRef.current?.offsetWidth || 1;
    const shouldMove = Math.abs(dragOffset) > Math.min(90, width * .14);
    setIsDragging(false);
    setDragOffset(0);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (shouldMove) move(dragOffset < 0 ? 1 : -1);
  }

  const dragOpacity = Math.max(.45, 1 - Math.abs(dragOffset) / 420);

  return (
    <div
      className="research-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Research findings"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false);
      }}
    >
      <div
        ref={stageRef}
        className={`research-stage ${isDragging ? "is-dragging" : ""}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
      >
        {previousIndex !== null && (
          <ResearchCard
            finding={researchFindings[previousIndex]}
            className={`is-exiting direction-${direction}`}
          />
        )}
        <ResearchCard
          finding={researchFindings[index]}
          className={isTransitioning ? `is-entering direction-${direction}` : "is-current"}
          style={isDragging ? {
            opacity: dragOpacity,
            transform: `translateX(${dragOffset}px)`,
            transition: "none",
          } : undefined}
        />
      </div>

      <div className="research-controls">
        <div className="research-arrows">
          <button type="button" onClick={() => move(-1)} aria-label="Previous research finding">←</button>
          <button type="button" onClick={() => move(1)} aria-label="Next research finding">→</button>
        </div>
        <div className="research-dots" aria-label="Choose a research finding">
          {researchFindings.map((finding, dotIndex) => (
            <button
              type="button"
              key={finding.title}
              className={dotIndex === index ? "is-active" : ""}
              aria-label={`Show research finding ${dotIndex + 1}`}
              aria-current={dotIndex === index ? "true" : undefined}
              onClick={() => showSlide(dotIndex, dotIndex > index ? "next" : "previous")}
            />
          ))}
        </div>
        <span className="research-count" aria-hidden="true">
          {String(index + 1).padStart(2, "0")} / {String(researchFindings.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
