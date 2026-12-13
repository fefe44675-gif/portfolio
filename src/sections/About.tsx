import { AddItem, ItemTools, T } from "../components/Editable";
import { useContent } from "../lib/content";

export function About() {
  const { about } = useContent().content;
  return (
    <section id="sobre" className="section">
      <div className="wrap split">
        <T as="h2" path={["about", "title"]} className="h2" />
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
          {about.paragraphs.map((_, i) => (
            <div key={i}>
              <T as="p" path={["about", "paragraphs", i]} className={i === 0 ? "text-fg" : ""} />
              <ItemTools path={["about", "paragraphs"]} index={i} />
            </div>
          ))}
          <AddItem path={["about", "paragraphs"]} item="Novo parágrafo" label="Parágrafo" />
        </div>
      </div>
    </section>
  );
}
