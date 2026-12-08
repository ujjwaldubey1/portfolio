import { caseStudy } from "@/lib/site";

export function CaseStudy() {
  return (
    <section id="case-study" className="section-shell section-pad">
      <p className="eyebrow">Case Studies</p>
      <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {caseStudy.title}
      </h2>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-8">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-ink">
              Problem
            </h3>
            <p className="mt-3 text-base font-medium leading-relaxed text-muted">
              {caseStudy.problem}
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-ink">
              System
            </h3>
            <p className="mt-3 text-base font-medium leading-relaxed text-muted">
              {caseStudy.system}
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-ink">
              Results
            </h3>
            <ul className="mt-3 space-y-2">
              {caseStudy.results.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-base font-medium leading-relaxed text-muted"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-3xl border border-line bg-soft p-6 sm:p-8">
          <p className="text-base font-bold text-ink">5-day outreach flow</p>
          <ol className="mt-6 space-y-0">
            {caseStudy.flow.map((step, index) => (
              <li key={`${step.day}-${step.title}`} className="relative flex gap-4 pb-6 last:pb-0">
                {index < caseStudy.flow.length - 1 ? (
                  <span
                    className="absolute left-[11px] top-6 h-[calc(100%-12px)] w-px bg-line"
                    aria-hidden
                  />
                ) : null}
                <span
                  className="relative z-10 mt-1 flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border-2 border-ink bg-white text-[10px] font-bold"
                  aria-hidden
                >
                  {index + 1}
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">
                    {step.day}
                  </p>
                  <p className="mt-1 text-sm font-bold text-ink">{step.title}</p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-muted">
                    {step.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
