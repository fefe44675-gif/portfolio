import { MapPin } from "lucide-react";
import * as m from "motion/react-m";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import { BinaryRain } from "../components/BinaryRain";
import { Button } from "../components/Button";
import { T } from "../components/Editable";
import { useContent } from "../lib/content";
import { safeHref } from "../lib/url";

const rise = (delay: number) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay } });

export function Hero() {
  const { contact } = useContent().content;
  return (
    <section id="inicio" className="relative flex min-h-[calc(100svh-4rem)] items-center overflow-hidden py-16">
      <BinaryRain />
      <div className="wrap relative">
      <m.div {...rise(0)} className="max-w-2xl">
        <T as="h1" path={["hero", "name"]} className="text-[clamp(2.75rem,8vw,5.25rem)] font-bold leading-[0.98] tracking-[-0.035em] text-balance" />
        <T as="p" path={["hero", "role"]} className="mt-6 text-lg font-medium text-accent sm:text-xl" />
        <T as="p" path={["hero", "intro"]} className="mt-4 max-w-xl text-lg leading-relaxed text-muted" />
        <div className="mt-8 flex flex-wrap gap-3">
          <Button variant="solid" href="#projeto"><T path={["hero", "primary"]} /></Button>
          <Button href="#contato"><T path={["hero", "secondary"]} /></Button>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
          <span className="flex items-center gap-2"><MapPin size={16} aria-hidden /><T path={["hero", "location"]} /></span>
          <a className="link" href={safeHref(contact.github)} target="_blank" rel="noopener noreferrer"><GithubIcon /> GitHub</a>
          <a className="link" href={safeHref(contact.linkedin)} target="_blank" rel="noopener noreferrer"><LinkedinIcon /> LinkedIn</a>
        </div>
      </m.div>
      </div>
    </section>
  );
}
