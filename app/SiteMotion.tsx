"use client";

import { useEffect, useRef } from "react";

const clamp = (value: number, minimum: number, maximum: number) =>
  Math.min(maximum, Math.max(minimum, value));

export function SiteMotion() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const revealElements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const parallaxElements = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    const tiltElements = Array.from(document.querySelectorAll<HTMLElement>("[data-tilt]"));
    const magneticElements = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));
    let scrollFrame = 0;
    let pointerFrame = 0;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let glowX = targetX;
    let glowY = targetY;

    revealElements.forEach((element) => {
      if (element.getBoundingClientRect().top < window.innerHeight * 0.94) {
        element.classList.add("is-visible");
      }
    });
    body.classList.add("motion-ready");

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -9%", threshold: 0.08 },
    );
    revealElements.forEach((element) => {
      if (!element.classList.contains("is-visible")) revealObserver.observe(element);
    });

    const updateScrollEffects = () => {
      scrollFrame = 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      root.style.setProperty("--scroll-progress", `${clamp(window.scrollY / maxScroll, 0, 1)}`);

      if (reducedMotion.matches) return;
      parallaxElements.forEach((element) => {
        const speed = Number(element.dataset.parallax || 0.04);
        const rect = element.getBoundingClientRect();
        const distanceFromCenter = rect.top + rect.height / 2 - window.innerHeight / 2;
        const offset = clamp(-distanceFromCenter * speed, -38, 38);
        element.style.setProperty("--parallax-y", `${offset.toFixed(2)}px`);
      });
    };

    const requestScrollUpdate = () => {
      if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollEffects);
    };

    const animateGlow = () => {
      const glow = glowRef.current;
      if (!glow) return;
      glowX += (targetX - glowX) * 0.14;
      glowY += (targetY - glowY) * 0.14;
      glow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`;
      if (Math.abs(targetX - glowX) > 0.2 || Math.abs(targetY - glowY) > 0.2) {
        pointerFrame = window.requestAnimationFrame(animateGlow);
      } else {
        pointerFrame = 0;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (finePointer.matches) {
        const shiftX = (event.clientX / window.innerWidth - 0.5) * 18;
        const shiftY = (event.clientY / window.innerHeight - 0.5) * 12;
        root.style.setProperty("--pointer-shift-x", `${shiftX.toFixed(2)}px`);
        root.style.setProperty("--pointer-shift-y", `${shiftY.toFixed(2)}px`);
        root.style.setProperty("--pointer-copy-x", `${(-shiftX * 0.38).toFixed(2)}px`);
        root.style.setProperty("--pointer-orbit-x", `${(shiftX * 1.6).toFixed(2)}px`);
        root.style.setProperty("--pointer-orbit-y", `${(shiftY * 1.6).toFixed(2)}px`);
        body.classList.add("has-pointer");
        if (!reducedMotion.matches && !pointerFrame) {
          pointerFrame = window.requestAnimationFrame(animateGlow);
        }
      }
    };

    const tiltCleanups = tiltElements.map((element) => {
      const handleTilt = (event: PointerEvent) => {
        if (reducedMotion.matches || !finePointer.matches) return;
        const rect = element.getBoundingClientRect();
        const x = clamp((event.clientX - rect.left) / rect.width, 0, 1);
        const y = clamp((event.clientY - rect.top) / rect.height, 0, 1);
        element.style.setProperty("--tilt-x", `${((0.5 - y) * 3).toFixed(2)}deg`);
        element.style.setProperty("--tilt-y", `${((x - 0.5) * 4).toFixed(2)}deg`);
        element.style.setProperty("--glow-x", `${(x * 100).toFixed(1)}%`);
        element.style.setProperty("--glow-y", `${(y * 100).toFixed(1)}%`);
      };
      const resetTilt = () => {
        element.style.setProperty("--tilt-x", "0deg");
        element.style.setProperty("--tilt-y", "0deg");
      };
      element.addEventListener("pointermove", handleTilt);
      element.addEventListener("pointerleave", resetTilt);
      return () => {
        element.removeEventListener("pointermove", handleTilt);
        element.removeEventListener("pointerleave", resetTilt);
      };
    });

    const magneticCleanups = magneticElements.map((element) => {
      const handleMagnet = (event: PointerEvent) => {
        if (reducedMotion.matches || !finePointer.matches) return;
        const rect = element.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 12;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 9;
        element.style.setProperty("--magnetic-x", `${x.toFixed(2)}px`);
        element.style.setProperty("--magnetic-y", `${y.toFixed(2)}px`);
      };
      const resetMagnet = () => {
        element.style.setProperty("--magnetic-x", "0px");
        element.style.setProperty("--magnetic-y", "0px");
      };
      element.addEventListener("pointermove", handleMagnet);
      element.addEventListener("pointerleave", resetMagnet);
      return () => {
        element.removeEventListener("pointermove", handleMagnet);
        element.removeEventListener("pointerleave", resetMagnet);
      };
    });

    updateScrollEffects();
    window.addEventListener("scroll", requestScrollUpdate, { passive: true });
    window.addEventListener("resize", requestScrollUpdate);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      revealObserver.disconnect();
      tiltCleanups.forEach((cleanup) => cleanup());
      magneticCleanups.forEach((cleanup) => cleanup());
      window.removeEventListener("scroll", requestScrollUpdate);
      window.removeEventListener("resize", requestScrollUpdate);
      window.removeEventListener("pointermove", handlePointerMove);
      window.cancelAnimationFrame(scrollFrame);
      window.cancelAnimationFrame(pointerFrame);
      body.classList.remove("motion-ready", "has-pointer");
      root.style.removeProperty("--scroll-progress");
      root.style.removeProperty("--pointer-shift-x");
      root.style.removeProperty("--pointer-shift-y");
      root.style.removeProperty("--pointer-copy-x");
      root.style.removeProperty("--pointer-orbit-x");
      root.style.removeProperty("--pointer-orbit-y");
    };
  }, []);

  return (
    <>
      <div className="pointer-glow" ref={glowRef} aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true">
        <span />
      </div>
    </>
  );
}
