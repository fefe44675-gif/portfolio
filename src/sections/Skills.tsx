import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useState } from "react";
import { Filter } from "../components/Filter";
import { AddItem, ItemTools, T } from "../components/Editable";
import { editing, useContent } from "../lib/content";

export function Skills() {
  const { skills } = useContent().content;
  const [only, setOnly] = useState<string | null>(null);
  return (
    <section id="tecnologias" className="section">
      <div className="wrap split">
        <div>
          <T as="h2" path={["skills", "title"]} className="h2" />
          <T as="p" path={["skills", "note"]} className="mt-3 text-muted" />
        </div>
        <div className="min-w-0">
          {!editing && <div className="mb-6"><Filter label="Filtrar por categoria" options={skills.groups.map((g) => g.name)} value={only} onChange={setOnly} /></div>}
          <dl className="border-t border-line">
            <AnimatePresence initial={false}>
            {skills.groups.map((group, g) => (!only || group.name === only) && (
              <m.div key={g} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="group grid gap-3 border-b border-line py-6 sm:grid-cols-[13rem_1fr]">
                <dt className="font-semibold transition-colors group-hover:text-accent">
                  <T path={["skills", "groups", g, "name"]} />
                  <ItemTools path={["skills", "groups"]} index={g} />
                </dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((_, i) => (
                      <li key={i} className="chip">
                        <T path={["skills", "groups", g, "items", i]} />
                        <ItemTools path={["skills", "groups", g, "items"]} index={i} />
                      </li>
                    ))}
                    <li className="edit-only"><AddItem path={["skills", "groups", g, "items"]} item="Novo item" label="Item" /></li>
                  </ul>
                </dd>
              </m.div>
            ))}
            </AnimatePresence>
          </dl>
          <AddItem path={["skills", "groups"]} item={{ name: "Nova categoria", items: ["Novo item"] }} label="Categoria" />
        </div>
      </div>
    </section>
  );
}
