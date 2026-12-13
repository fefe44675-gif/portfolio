import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import type { ElementType, FocusEvent, ReactNode } from "react";
import { editing, get, useContent } from "../lib/content";
import type { Path } from "../lib/types";

/** Texto vindo do content.json. No modo de edição, pode ser alterado no próprio lugar. */
export function T({ path, as: Tag = "span", className }: { path: Path; as?: ElementType; className?: string }) {
  const { content, set } = useContent();
  const value = String(get(content, path) ?? "");
  if (!editing) return <Tag className={className}>{value}</Tag>;
  return (
    <Tag
      key={value}
      className={`editable ${className ?? ""}`}
      contentEditable="plaintext-only"
      suppressContentEditableWarning
      role="textbox"
      aria-label={`Editar ${path.join(" ")}`}
      data-path={path.join(".")}
      onBlur={(e: FocusEvent<HTMLElement>) => {
        const next = e.currentTarget.innerText.replace(/\n+$/, "");
        if (next !== value) set(path, next);
      }}
    >
      {value}
    </Tag>
  );
}

function IconButton({ label, onClick, disabled, children }: { label: string; onClick: () => void; disabled?: boolean; children: ReactNode }) {
  return (
    <button type="button" className="tool" title={label} aria-label={label} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

/** Mover e remover um item de lista (somente no modo de edição). */
export function ItemTools({ path, index }: { path: Path; index: number }) {
  const { content, set } = useContent();
  if (!editing) return null;
  const list: unknown[] = get(content, path);
  const move = (to: number) => {
    const next = [...list];
    [next[index], next[to]] = [next[to], next[index]];
    set(path, next);
  };
  return (
    <span className="ml-1 inline-flex gap-1 align-middle">
      <IconButton label="Mover para cima" disabled={index === 0} onClick={() => move(index - 1)}><ArrowUp size={13} /></IconButton>
      <IconButton label="Mover para baixo" disabled={index === list.length - 1} onClick={() => move(index + 1)}><ArrowDown size={13} /></IconButton>
      <IconButton label="Remover" onClick={() => set(path, list.filter((_, i) => i !== index))}><Trash2 size={13} /></IconButton>
    </span>
  );
}

export function AddItem({ path, item, label }: { path: Path; item: unknown; label: string }) {
  const { content, set } = useContent();
  if (!editing) return null;
  return (
    <button type="button" className="add" onClick={() => set(path, [...get(content, path), typeof item === "function" ? item() : structuredClone(item)])}>
      <Plus size={14} /> {label}
    </button>
  );
}
