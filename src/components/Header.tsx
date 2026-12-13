import { Menu, X } from "lucide-react";
import { useScroll } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useState } from "react";
import { editing } from "../lib/content";
import { T } from "./Editable";

const links = [
  ["sobre", "about"],
  ["tecnologias", "skills"],
  ["projeto", "project"],
  ["trajetoria", "path"],
  ["contato", "contact"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const [current, setCurrent] = useState("");
  useEffect(() => {
    // A seção atual é a última que já passou de um terço da tela.
    const update = () => setCurrent(links.map(([id]) => id).filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < innerHeight / 3).pop() ?? "");
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, []);

  const items = links.map(([id, key]) =>
    editing ? (
      <T key={id} path={["nav", key]} className="nav-link" />
    ) : (
      <a key={id} className="nav-link" href={`#${id}`} aria-current={current === id ? "location" : undefined} onClick={() => setOpen(false)}>
        <T path={["nav", key]} />
      </a>
    ),
  );

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-ink/90 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between">
        {editing ? (
          <T path={["nav", "brand"]} className="font-semibold" />
        ) : (
          <a href="#inicio" className="font-semibold tracking-tight"><T path={["nav", "brand"]} /></a>
        )}
        <nav aria-label="Principal" className="hidden gap-8 md:flex">{items}</nav>
        <button type="button" className="tool size-10 md:hidden" aria-expanded={open} aria-controls="menu" aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen(!open)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <nav id="menu" aria-label="Menu" className="wrap flex flex-col border-t border-line py-3 md:hidden [&>*]:py-3 [&>*]:text-lg">
          {items}
        </nav>
      )}
      <m.div aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent" style={{ scaleX: scrollYProgress }} />
    </header>
  );
}
