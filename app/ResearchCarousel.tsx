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

const transitionDuration = 820;
const autoplayDelay = 6200;
const minimumSettleDuration = 120;
const maximumSettleDuration = 420;

type Direction = "next" | "previous";
type DragPreview = {
  direction: Direction;
  index: number;
};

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
  const dragOffsetRef = useRef(0);
  const dragPreviewRef = useRef<DragPreview | null>(null);
  const [index, setIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<Direction>("next");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isSettlingDrag, setIsSettlingDrag] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [dragPreview, setDragPreview] = useState<DragPreview | null>(null);
  const [gestureWidth, setGestureWidth] = useState(1);
  const [settleDuration, setSettleDuration] = useState(minimumSettleDuration);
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
    if (isTransitioning || isSettlingDrag || nextIndex === index) return;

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
  }, [index, isSettlingDrag, isTransitioning, prefersReducedMotion]);

  const move = useCallback((step: number) => {
    const nextIndex = (index + step + researchFindings.length) % researchFindings.length;
    showSlide(nextIndex, step > 0 ? "next" : "previous");
  }, [index, showSlide]);

  useEffect(() => {
    if (prefersReducedMotion || isHovering || isFocused || isDragging || isSettlingDrag || isTransitioning) {
      return;
    }

    const timer = window.setTimeout(() => move(1), autoplayDelay);
    return () => window.clearTimeout(timer);
  }, [index, isDragging, isFocused, isHovering, isSettlingDrag, isTransitioning, move, prefersReducedMotion]);

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (isTransitioning || isSettlingDrag || (event.target as HTMLElement).closest("a, button")) return;
    dragStartRef.current = event.clientX;
    dragOffsetRef.current = 0;
    dragPreviewRef.current = null;
    setGestureWidth(stageRef.current?.offsetWidth || 1);
    setDragOffset(0);
    setDragPreview(null);
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!isDragging) return;
    const width = stageRef.current?.offsetWidth || 1;
    setGestureWidth(width);
    const nextOffset = Math.max(-width * .96, Math.min(width * .96, event.clientX - dragStartRef.current));
    const nextDirection: Direction = nextOffset < 0 ? "next" : "previous";
    const step = nextDirection === "next" ? 1 : -1;

    if (Math.abs(nextOffset) > 2) {
      const nextPreview = {
        direction: nextDirection,
        index: (index + step + researchFindings.length) % researchFindings.length,
      };
      dragPreviewRef.current = nextPreview;
      setDragPreview(nextPreview);
    } else {
      dragPreviewRef.current = null;
      setDragPreview(null);
    }

    dragOffsetRef.current = nextOffset;
    setDragOffset(nextOffset);
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>, forceCancel = false) {
    if (!isDragging) return;
    const width = stageRef.current?.offsetWidth || 1;
    const activeOffset = dragOffsetRef.current;
    const activePreview = dragPreviewRef.current;
    const progress = Math.min(1, Math.abs(activeOffset) / width);
    const shouldMove = !forceCancel && activePreview !== null
      && Math.abs(activeOffset) > Math.min(90, width * .14);
    const targetOffset = shouldMove
      ? (activePreview.direction === "next" ? -width : width)
      : 0;
    const remainingProgress = shouldMove ? 1 - progress : progress;
    const nextSettleDuration = Math.round(
      minimumSettleDuration
      + remainingProgress * (maximumSettleDuration - minimumSettleDuration),
    );

    setIsDragging(false);
    setIsSettlingDrag(true);
    setSettleDuration(nextSettleDuration);
    setDragOffset(targetOffset);

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (!activePreview || Math.abs(activeOffset) <= 2 || prefersReducedMotion) {
      if (shouldMove && activePreview) setIndex(activePreview.index);
      dragOffsetRef.current = 0;
      dragPreviewRef.current = null;
      setDragOffset(0);
      setDragPreview(null);
      setIsSettlingDrag(false);
      return;
    }

    if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
    transitionTimerRef.current = setTimeout(() => {
      if (shouldMove) setIndex(activePreview.index);
      dragOffsetRef.current = 0;
      dragPreviewRef.current = null;
      setDragOffset(0);
      setDragPreview(null);
      setIsSettlingDrag(false);
    }, nextSettleDuration);
  }

  const dragProgress = Math.min(1, Math.abs(dragOffset) / gestureWidth);
  const outgoingOpacity = Math.cos(dragProgress * Math.PI / 2);
  const incomingOpacity = Math.sin(dragProgress * Math.PI / 2);
  const gestureTransition = isSettlingDrag
    ? `transform ${settleDuration}ms cubic-bezier(.2,.72,.2,1), opacity ${settleDuration}ms cubic-bezier(.2,.72,.2,1)`
    : "none";
  const incomingOffset = dragPreview
    ? dragOffset + (dragPreview.direction === "next" ? gestureWidth : -gestureWidth)
    : 0;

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
        onPointerCancel={(event) => finishDrag(event, true)}
      >
        {dragPreview ? (
          <>
            <ResearchCard
              finding={researchFindings[index]}
              className="is-gesture-outgoing"
              style={{
                opacity: outgoingOpacity,
                transform: `translate3d(${dragOffset}px, 0, 0)`,
                transition: gestureTransition,
              }}
            />
            <ResearchCard
              finding={researchFindings[dragPreview.index]}
              className="is-gesture-incoming"
              style={{
                opacity: incomingOpacity,
                transform: `translate3d(${incomingOffset}px, 0, 0)`,
                transition: gestureTransition,
              }}
            />
          </>
        ) : (
          <>
            {previousIndex !== null && (
              <ResearchCard
                finding={researchFindings[previousIndex]}
                className={`is-exiting direction-${direction}`}
              />
            )}
            <ResearchCard
              finding={researchFindings[index]}
              className={isTransitioning ? `is-entering direction-${direction}` : "is-current"}
            />
          </>
        )}
      </div>

      <div className="research-controls">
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
      </div>
    </div>
  );
}
