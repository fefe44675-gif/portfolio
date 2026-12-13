/** Botões de filtro. O primeiro mostra tudo. */
export function Filter({ label, options, value, onChange }: { label: string; options: string[]; value: string | null; onChange: (v: string | null) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {[null, ...options].map((option) => (
        <button key={option ?? ""} type="button" className="filter" aria-pressed={value === option} onClick={() => onChange(option)}>
          {option ?? "Tudo"}
        </button>
      ))}
    </div>
  );
}
