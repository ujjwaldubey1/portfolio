import { skillGroups } from "@/lib/site";

export function Skills() {
  return (
    <section id="skills" className="border-y border-line bg-soft">
      <div className="section-shell section-pad">
        <p className="eyebrow">Skills</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Tools I use to ship
        </h2>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-ink">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-line bg-white px-3 py-1.5 text-sm font-medium text-ink"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
