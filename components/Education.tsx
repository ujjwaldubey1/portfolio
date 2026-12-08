import { education } from "@/lib/site";

export function Education() {
  return (
    <section id="education" className="section-shell section-pad">
      <p className="eyebrow">Education</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {education.degree}
      </h2>
      <p className="mt-3 text-base font-medium text-muted">
        {education.school} · {education.period}
      </p>
    </section>
  );
}
