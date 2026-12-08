import { experience } from "@/lib/site";

export function Experience() {
  return (
    <section id="experience" className="section-shell section-pad">
      <p className="eyebrow">Experience</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Timeline
      </h2>

      <div className="mt-12 space-y-0 border-t border-line">
        {experience.map((item) => (
          <article
            key={`${item.role}-${item.org}`}
            className="grid gap-4 border-b border-line py-8 md:grid-cols-[220px_1fr] md:gap-10"
          >
            <div>
              <p className="text-sm font-semibold text-muted">{item.period}</p>
              <h3 className="mt-2 text-lg font-bold tracking-tight text-ink">
                {item.role}
              </h3>
              {item.orgUrl ? (
                <a
                  href={item.orgUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-block text-sm font-semibold text-ink underline-offset-4 hover:underline"
                >
                  {item.org}
                </a>
              ) : (
                <p className="mt-1 text-sm font-medium text-muted">{item.org}</p>
              )}
            </div>
            <ul className="space-y-2">
              {item.points.map((point) => (
                <li
                  key={point}
                  className="flex gap-3 text-sm font-medium leading-relaxed text-muted sm:text-base"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden
                  />
                  {point}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
