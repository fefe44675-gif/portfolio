import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import published from "../content/content.json";
import type { Content, Path } from "./types";

const KEY = "portfolio-draft";
const BASE = JSON.stringify(published);
export const editing = new URLSearchParams(location.search).has("editar");

/** Confere se um JSON importado tem o mesmo formato do conteúdo publicado. */
export function sameShape(value: unknown, model: unknown): boolean {
  if (Array.isArray(model)) {
    if (!Array.isArray(value)) return false;
    if (model.length === 0) return true;
    return value.every((v) => sameShape(v, model[0]));
  }
  if (model !== null && typeof model === "object") {
    if (value === null || typeof value !== "object" || Array.isArray(value)) return false;
    return Object.entries(model).every(([k, m]) => sameShape((value as Record<string, unknown>)[k], m));
  }
  return typeof value === typeof model;
}

function loadDraft(): Content {
  if (!editing) return published as Content;
  try {
    const draft = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (draft && draft.base === BASE) return draft.content as Content;
  } catch {
    /* rascunho indisponível */
  }
  return published as Content;
}

type Store = {
  content: Content;
  set: (path: Path, value: unknown) => void;
  replace: (content: Content) => void;
  reset: () => void;
  saveError: boolean;
};

const Ctx = createContext<Store | null>(null);

function setIn(target: unknown, path: Path, value: unknown): unknown {
  if (path.length === 0) return value;
  const [head, ...rest] = path;
  const copy: any = Array.isArray(target) ? [...target] : { ...(target as object) };
  copy[head] = setIn(copy[head], rest, value);
  return copy;
}

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<Content>(loadDraft);
  const [saveError, setSaveError] = useState(false);

  useEffect(() => {
    if (!editing) return;
    try {
      if (JSON.stringify(content) === BASE) localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, JSON.stringify({ base: BASE, content }));
      setSaveError(false);
    } catch {
      setSaveError(true);
    }
  }, [content]);

  useEffect(() => {
    document.title = content.meta.title;
  }, [content.meta.title]);

  const store: Store = {
    content,
    saveError,
    set: (path, value) => setContent((c) => setIn(c, path, value) as Content),
    replace: setContent,
    reset: () => setContent(published as Content),
  };
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useContent() {
  const store = useContext(Ctx);
  if (!store) throw new Error("ContentProvider ausente");
  return store;
}

export function get(content: Content, path: Path): any {
  return path.reduce<any>((node, key) => node?.[key], content);
}
