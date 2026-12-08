import { results } from "@/lib/site";

export function Results() {
  return (
    <section id="results" className="section-shell section-pad pt-6" aria-label="Results">
      <p className="eyebrow">Results</p>
      <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Outreach numbers that matter
      </h2>

      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-5">
        {results.map((item, index) => (
          <div
            key={item.label}
            className={`rounded-2xl border border-line bg-soft px-5 py-6 ${
              index === results.length - 1 ? "col-span-2 md:col-span-1" : ""
            }`}
          >
            <p className="text-3xl font-bold tracking-tight text-ink">{item.value}</p>
            <p className="mt-2 text-sm font-medium text-muted">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
