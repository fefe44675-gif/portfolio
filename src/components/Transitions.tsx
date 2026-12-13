import { useAnimationControls } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, type ReactNode } from "react";
import { editing } from "../lib/content";

/** Cortina entre as partes do site, acionada pelos links internos. */
export function ScreenTransition() {
  const curtain = useAnimationControls();

  useEffect(() => {
    if (editing) return;
    let busy = false;
    const click = async (e: MouseEvent) => {
      const link = (e.target as Element).closest?.('a[href^="#"]');
      if (!link || link.classList.contains("skip") || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const hash = link.getAttribute("href")!;
      const target = document.getElementById(hash.slice(1));
      if (!target || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      if (busy) return;
      busy = true;
      await curtain.start({ y: ["100%", "0%"], transition: { duration: 0.35, ease: "easeInOut" } });
      // offsetTop ignora a animação de entrada da seção, então o destino é exato.
      const anchor = target.closest<HTMLElement>("[data-reveal]") ?? target;
      scrollTo({ top: anchor.offsetTop - 64, behavior: "instant" });
      history.pushState(null, "", hash);
      await curtain.start({ y: "-100%", transition: { duration: 0.4, ease: "easeInOut" } });
      busy = false;
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, [curtain]);

  return <m.div aria-hidden initial={{ y: "100%" }} animate={curtain} className="pointer-events-none fixed inset-0 z-50 border-y-2 border-accent bg-surface" />;
}

/** Entrada de cada seção, em perspectiva, quando ela aparece na tela. */
export function Reveal({ children }: { children: ReactNode }) {
  if (editing) return children;
  return (
    <m.div data-reveal initial={{ opacity: 0, y: 70, rotateX: 8 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }} style={{ transformPerspective: 1200 }}>
      {children}
    </m.div>
  );
}
