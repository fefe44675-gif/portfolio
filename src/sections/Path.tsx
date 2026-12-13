import { useState } from "react";
import { Filter } from "../components/Filter";
import { AddItem, ItemTools, T } from "../components/Editable";
import { editing, useContent } from "../lib/content";

export function Trajectory() {
  const { path } = useContent().content;
  const [year, setYear] = useState<string | null>(null);
  const years = [...new Set(path.certificates.map((c) => c.year))].sort().reverse();
  return (
    <section id="trajetoria" className="section">
      <div className="wrap split">
        <T as="h2" path={["path", "title"]} className="h2" />
        <div className="min-w-0 space-y-14">
          <div>
            <T as="h3" path={["path", "educationTitle"]} className="h3" />
            {path.education.map((_, i) => (
              <div key={i} className="entry">
                <T as="p" path={["path", "education", i, "period"]} className="text-muted" />
                <div>
                  <T as="h4" path={["path", "education", i, "course"]} className="text-lg font-semibold" />
                  <T as="p" path={["path", "education", i, "school"]} className="text-muted" />
                  <T as="p" path={["path", "education", i, "status"]} className="mt-1 text-accent" />
                  <ItemTools path={["path", "education"]} index={i} />
                </div>
              </div>
            ))}
            <AddItem path={["path", "education"]} item={{ course: "Curso", school: "Instituição", period: "Ano", status: "Situação" }} label="Formação" />
          </div>
          <div>
            <T as="h3" path={["path", "certificatesTitle"]} className="h3" />
            {!editing && years.length > 1 && <div className="mb-2 mt-3"><Filter label="Filtrar certificados por ano" options={years} value={year} onChange={setYear} /></div>}
            {path.certificates.map((certificate, i) => (!year || certificate.year === year) && (
              <div key={i} className="entry">
                <T as="p" path={["path", "certificates", i, "year"]} className="text-muted" />
                <div>
                  <T as="h4" path={["path", "certificates", i, "name"]} className="font-semibold" />
                  <T as="p" path={["path", "certificates", i, "issuer"]} className="text-muted" />
                  <ItemTools path={["path", "certificates"]} index={i} />
                </div>
              </div>
            ))}
            <AddItem path={["path", "certificates"]} item={{ name: "Certificado", issuer: "Instituição", year: "Ano" }} label="Certificado" />
          </div>
        </div>
      </div>
    </section>
  );
}
