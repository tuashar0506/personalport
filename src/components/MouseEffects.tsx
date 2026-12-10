import { useEffect, useRef } from "react";

const spotlightTargets = [
  ".hero-photo-card",
  ".project-card",
  ".skill-card",
  ".credential-card",
  ".education-card",
  ".github-feature",
  ".contact-email-row",
].join(",");

export default function MouseEffects() {
  const auraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hasHoverPointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!hasHoverPointer || prefersReducedMotion) return;

    let frame = 0;
    let latestEvent: PointerEvent | null = null;
    let activeTarget: HTMLElement | null = null;

    const clearActiveTarget = () => {
      activeTarget?.removeAttribute("data-mouse-active");
      activeTarget?.style.removeProperty("--spot-x");
      activeTarget?.style.removeProperty("--spot-y");
      activeTarget?.style.removeProperty("--tilt-x");
      activeTarget?.style.removeProperty("--tilt-y");
      activeTarget = null;
    };

    const clearPointer = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      latestEvent = null;
      clearActiveTarget();
      auraRef.current?.classList.remove("is-visible");
      if (auraRef.current) auraRef.current.dataset.interactive = "false";
    };

    const renderPointer = () => {
      frame = 0;
      const event = latestEvent;
      if (!event) return;

      const aura = auraRef.current;
      if (aura) {
        aura.style.setProperty("--pointer-x", `${event.clientX}px`);
        aura.style.setProperty("--pointer-y", `${event.clientY}px`);
        aura.classList.add("is-visible");
      }

      const origin = event.target;
      const target = origin instanceof Element
        ? origin.closest<HTMLElement>(spotlightTargets)
        : null;

      if (target !== activeTarget) {
        clearActiveTarget();
        activeTarget = target;
      }

      if (target) {
        const bounds = target.getBoundingClientRect();
        const localX = Math.max(0, Math.min(bounds.width, event.clientX - bounds.left));
        const localY = Math.max(0, Math.min(bounds.height, event.clientY - bounds.top));
        target.style.setProperty("--spot-x", `${localX}px`);
        target.style.setProperty("--spot-y", `${localY}px`);
        target.dataset.mouseActive = "true";

        if (target.matches(".hero-photo-card, .project-card, .skill-card")) {
          const tilt = target.matches(".hero-photo-card") ? 3.5 : 1.8;
          target.style.setProperty("--tilt-x", `${((bounds.height / 2 - localY) / bounds.height) * tilt}deg`);
          target.style.setProperty("--tilt-y", `${((localX - bounds.width / 2) / bounds.width) * tilt}deg`);
        }
      }

      const overControl = origin instanceof Element && Boolean(origin.closest("a, button, input, select, textarea"));
      if (aura) aura.dataset.interactive = String(overControl);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      latestEvent = event;
      if (!frame) frame = window.requestAnimationFrame(renderPointer);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("blur", clearPointer);
    document.documentElement.addEventListener("pointerleave", clearPointer);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", clearPointer);
      document.documentElement.removeEventListener("pointerleave", clearPointer);
      clearPointer();
    };
  }, []);

  return <div ref={auraRef} className="mouse-aura" aria-hidden="true" />;
}
