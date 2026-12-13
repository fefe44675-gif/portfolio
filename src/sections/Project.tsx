import { AddItem, ItemTools, T } from "../components/Editable";
import { useContent } from "../lib/content";
import { spotlight } from "../lib/pointer";

export function Project() {
  const { project } = useContent().content;
  return (
    <section id="projeto" className="section">
      <div className="wrap split">
        <T as="h2" path={["project", "title"]} className="h2" />
        <article onPointerMove={spotlight} className="spot min-w-0 rounded-2xl border border-line bg-surface p-7 transition-colors hover:border-accent/50 sm:p-10">
          <T as="h3" path={["project", "name"]} className="text-4xl font-bold tracking-tight sm:text-5xl" />
          <T as="p" path={["project", "subtitle"]} className="mt-3 text-xl font-medium" />
          <T as="p" path={["project", "summary"]} className="mt-5 leading-relaxed text-muted" />
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((_, i) => (
              <li key={i} className="chip">
                <T path={["project", "tags", i]} />
                <ItemTools path={["project", "tags"]} index={i} />
              </li>
            ))}
            <li className="edit-only"><AddItem path={["project", "tags"]} item="Nova" label="Etiqueta" /></li>
          </ul>
        </article>
      </div>
    </section>
  );
}
