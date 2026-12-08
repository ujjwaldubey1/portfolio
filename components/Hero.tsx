import Image from "next/image";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section id="top" className="section-shell pb-10 pt-10 md:pb-16 md:pt-14">
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div className="max-w-xl">
          <p className="text-[15px] font-semibold leading-snug text-ink sm:text-base">
            {site.greeting}
          </p>
          <h1 className="mt-3 text-[2.6rem] font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-[3.5rem] lg:text-[4rem]">
            {site.roleTitle}
          </h1>
          <p className="mt-5 max-w-md text-base font-medium leading-relaxed text-muted sm:text-lg">
            {site.tagline}
          </p>

          <div className="mt-8">
            <a href="#contact" className="btn-primary">
              Get Started
            </a>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-muted">
              {site.ctaMicrocopy}
            </p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <Image
            src={site.heroImage}
            alt="Line illustration of a person collaborating on a video call while building systems at a laptop"
            width={960}
            height={720}
            priority
            className="h-auto w-full object-contain"
          />
        </div>
      </div>

      <div className="mt-14 border-t border-line pt-8 md:mt-20">
        <p className="text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
          A few of the places I worked
        </p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {site.places.map((place) => (
            <li
              key={place}
              className="text-lg font-bold tracking-tight text-ink/35 sm:text-xl"
            >
              {place}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
