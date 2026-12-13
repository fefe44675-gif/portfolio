import type { PointerEvent } from "react";

/** Informa ao CSS a posição do ponteiro, para o brilho que o acompanha. */
export function spotlight(e: PointerEvent<HTMLElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
}
