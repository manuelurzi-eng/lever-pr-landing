import { useEffect } from "react";

/**
 * Faithful port of the static landing's vanilla-JS motion layer:
 *  - scroll/entrance reveals (IntersectionObserver, staggered by sibling index)
 *  - count-up stat counters (easeOutCubic over 1300ms)
 *  - full prefers-reduced-motion fallbacks
 * Runs once after the DOM is painted.
 */
export function useLandingMotion() {
  useEffect(() => {
    let reduce = false;
    try {
      reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {
      /* noop */
    }
    const io = "IntersectionObserver" in window;

    /* ---- Scroll / entrance reveals ---- */
    const revealSel = [
      ".hero .eyebrow", ".hero h1", ".hero .lead-p", ".hero .cta-row",
      ".hero .stat-card", ".hero .press-strip",
      "section .container > .eyebrow", "section .container > h2",
      "section .container > .lead-p",
      ".pain-card", ".outcome", ".differ-row", ".phase",
      ".nums .grid > div", ".case", ".quote", ".faq-item",
      ".final .cta-row", ".final .contact",
    ].join(",");
    const revealEls = Array.prototype.slice.call(
      document.querySelectorAll(revealSel)
    ) as HTMLElement[];

    function show(el: HTMLElement) {
      const parent = el.parentNode as HTMLElement;
      const sibs = Array.prototype.filter.call(parent.children, (c: Element) =>
        revealEls.indexOf(c as HTMLElement) !== -1
      ) as HTMLElement[];
      const idx = sibs.indexOf(el);
      el.style.transitionDelay = Math.min(idx < 0 ? 0 : idx, 6) * 70 + "ms";
      el.style.opacity = "1";
      el.style.transform = "none";
    }

    let rObs: IntersectionObserver | null = null;
    if (reduce || !io) {
      revealEls.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
    } else {
      rObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              show(e.target as HTMLElement);
              rObs!.unobserve(e.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
      );
      revealEls.forEach((el) => rObs!.observe(el));
    }

    /* ---- Count-up stat counters ---- */
    const counters = Array.prototype.slice.call(
      document.querySelectorAll(".count")
    ) as HTMLElement[];

    function runCount(el: HTMLElement) {
      const target = parseInt(el.getAttribute("data-to") || "0", 10) || 0;
      if (reduce) {
        el.textContent = String(target);
        return;
      }
      const dur = 1300;
      let start: number | null = null;
      function step(ts: number) {
        if (start === null) start = ts;
        const p = Math.min((ts - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3); /* easeOutCubic */
        el.textContent = String(Math.round(eased * target));
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = String(target);
      }
      el.textContent = "0";
      requestAnimationFrame(step);
    }

    let cObs: IntersectionObserver | null = null;
    if (!io) {
      counters.forEach((el) => {
        el.textContent = el.getAttribute("data-to");
      });
    } else {
      cObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              runCount(e.target as HTMLElement);
              cObs!.unobserve(e.target);
            }
          });
        },
        { threshold: 0.6 }
      );
      counters.forEach((el) => cObs!.observe(el));
    }

    return () => {
      rObs?.disconnect();
      cObs?.disconnect();
    };
  }, []);
}
