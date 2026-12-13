import type { ReactNode } from "react";
import { editing } from "../lib/content";

export function Button({ href, children, variant = "ghost", external }: { href?: string; children: ReactNode; variant?: "solid" | "ghost"; external?: boolean }) {
  const className = `btn ${variant === "solid" ? "btn-solid" : "btn-ghost"}`;
  // Na edição, o clique serve para alterar o texto, não para navegar.
  if (editing) return <span className={className}>{children}</span>;
  return (
    <a className={className} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}
