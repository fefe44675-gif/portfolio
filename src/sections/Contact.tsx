import { Check, Copy, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import { useState } from "react";
import { Button } from "../components/Button";
import { T } from "../components/Editable";
import { editing, useContent } from "../lib/content";
import { safeHref } from "../lib/url";

export function Contact() {
  const { contact } = useContent().content;
  const short = (url: string) => url.replace(/^https:\/\/(www\.)?/, "");
  const email = contact.email.trim();
  const [copied, setCopied] = useState("");
  const copy = async (label: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(""), 1500);
    } catch {
      setCopied("");
    }
  };
  const rows = [
    ...(email ? [{ label: "E-mail", text: email, href: `mailto:${email}`, icon: <Mail size={18} aria-hidden /> }] : []),
    { label: "LinkedIn", text: short(contact.linkedin), href: contact.linkedin, icon: <LinkedinIcon /> },
    { label: "GitHub", text: short(contact.github), href: contact.github, icon: <GithubIcon /> },
  ];
  return (
    <section id="contato" className="section">
      <div className="wrap">
        <T as="h2" path={["closing", "title"]} className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-balance sm:text-6xl" />
        <T as="p" path={["closing", "text"]} className="mt-5 max-w-xl text-lg text-muted" />
        <div className="mt-8 flex flex-wrap gap-3">
          {(email || editing) && <Button variant="solid" href={safeHref(`mailto:${email}`)}><Mail size={17} aria-hidden /><T path={["closing", "emailButton"]} /></Button>}
          <Button variant={email ? "ghost" : "solid"} external href={safeHref(contact.linkedin)}><LinkedinIcon /><T path={["closing", "linkedinButton"]} /></Button>
        </div>
        {editing && !email && <p className="mt-3 text-sm text-accent">Preencha o e-mail em "Links e SEO", na barra inferior, para exibir o botão aos visitantes.</p>}
        <ul className="mt-16 border-t border-line">
          {rows.map((r) => (
            <li key={r.label} className="flex items-center gap-3 border-b border-line">
              <a className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-1 py-5 transition-colors hover:text-accent" href={safeHref(r.href)} {...(r.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
                {r.icon}
                <span className="w-24 text-muted">{r.label}</span>
                <span className="break-all">{r.text}</span>
              </a>
              <button type="button" className="tool size-10 shrink-0" aria-label={`Copiar ${r.label}`} title={`Copiar ${r.label}`} onClick={() => copy(r.label, r.href.replace(/^mailto:/, ""))}>
                {copied === r.label ? <Check size={16} className="text-accent" /> : <Copy size={16} />}
              </button>
            </li>
          ))}
        </ul>
        <p className="sr-only" role="status">{copied && `${copied} copiado`}</p>
        <T as="p" path={["closing", "footer"]} className="mt-10 pb-10 text-sm text-muted" />
      </div>
    </section>
  );
}
