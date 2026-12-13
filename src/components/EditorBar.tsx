import { Download, RotateCcw, Settings, Upload, X } from "lucide-react";
import { useState } from "react";
import published from "../content/content.json";
import { get, sameShape, useContent } from "../lib/content";
import type { Content, Path } from "../lib/types";

const fields: [string, Path][] = [
  ["E-mail", ["contact", "email"]],
  ["GitHub", ["contact", "github"]],
  ["LinkedIn", ["contact", "linkedin"]],
  ["Título da aba e do compartilhamento", ["meta", "title"]],
  ["Descrição para buscadores", ["meta", "description"]],
  ["Endereço do site (https://...)", ["meta", "url"]],
];

export default function EditorBar() {
  const { content, set, replace, reset, saveError } = useContent();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  const download = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(content, null, 2) + "\n"], { type: "application/json" }));
    Object.assign(document.createElement("a"), { href: url, download: "content.json" }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage("Substitua src/content/content.json pelo arquivo baixado.");
  };

  const importFile = async (file?: File) => {
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!sameShape(data, published)) throw new Error();
      replace(data as Content);
      setMessage("Conteúdo importado.");
    } catch {
      setMessage("Arquivo não reconhecido. Use um content.json gerado por este site.");
    }
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-accent/60 bg-surface">
      {open && (
        <div className="wrap grid max-h-[50vh] gap-3 overflow-auto py-4 sm:grid-cols-2">
          {fields.map(([label, path]) => (
            <label key={label} className="text-sm text-muted">
              {label}
              <input className="mt-1 w-full rounded-lg border border-line bg-ink px-3 py-2 text-fg" value={String(get(content, path))} onChange={(e) => set(path, e.target.value)} />
            </label>
          ))}
        </div>
      )}
      <div className="wrap flex flex-wrap items-center py-2 text-sm">
        <strong className="mr-auto">Modo de edição</strong>
        <button type="button" className="add" aria-expanded={open} onClick={() => setOpen(!open)}><Settings size={14} />Links e SEO</button>
        <button type="button" className="add" onClick={download}><Download size={14} />Baixar content.json</button>
        <label className="add"><Upload size={14} />Importar<input type="file" accept="application/json" className="sr-only" onChange={(e) => importFile(e.target.files?.[0])} /></label>
        <button type="button" className="add" onClick={() => confirm("Descartar o rascunho e voltar ao conteúdo publicado?") && reset()}><RotateCcw size={14} />Descartar</button>
        <a className="add" href={location.pathname + location.hash}><X size={14} />Sair</a>
        <p className="w-full text-muted" role="status">
          {saveError ? "O rascunho não coube no navegador. Baixe o content.json antes de fechar." : message || "Clique em um texto para alterar. O rascunho fica só neste navegador até você publicar o arquivo."}
        </p>
      </div>
    </div>
  );
}
