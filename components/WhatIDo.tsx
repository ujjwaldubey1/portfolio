import { whatIDo } from "@/lib/site";

export function WhatIDo() {
  return (
    <section id="work" className="border-y border-line bg-soft">
      <div className="section-shell section-pad">
        <p className="eyebrow">What I do</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Automation, growth systems, and community distribution.
        </h2>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {whatIDo.map((item, index) => (
            <article
              key={item.title}
              className="rounded-3xl border border-line bg-white p-6"
            >
              <p className="text-sm font-bold text-accent">0{index + 1}</p>
              <h3 className="mt-4 text-xl font-bold tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-sm font-medium leading-relaxed text-muted">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
