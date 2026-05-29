import { JourneyStepData } from "@/lib/journey-data";

type Props = {
  step: JourneyStepData;
  active: boolean;
};

function StepVisual({ variant }: { variant: JourneyStepData["visual"] }) {
  if (variant === "circuit") {
    return (
      <svg viewBox="0 0 300 180" className="h-40 w-full text-[#e05c2a]/70">
        <path
          d="M10 30 H130 V90 H220 V40 H290"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeDasharray="8 8"
          className="animate-dash"
        />
        <path
          d="M10 120 H80 V70 H170 V130 H290"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeDasharray="8 8"
          className="animate-dash"
        />
      </svg>
    );
  }
  if (variant === "seo") {
    return (
      <div className="h-40 w-full rounded-lg border border-[#5a5a5a] p-4">
        <div className="flex h-full items-end gap-3">
          {[35, 50, 70, 45, 85, 62].map((h, i) => (
            <div
              key={h}
              style={{ height: `${h}%`, animationDelay: `${i * 80}ms` }}
              className="w-full origin-bottom animate-pulse rounded-sm bg-[#e05c2a]/70"
            />
          ))}
        </div>
      </div>
    );
  }
  if (variant === "chain") {
    return (
      <div className="relative h-40 w-full">
        {[18, 36, 54, 72, 90].map((left, idx) => (
          <span
            key={left}
            className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-[#f5c97a]"
            style={{
              left: `${left}%`,
              boxShadow: "0 0 14px rgba(245, 201, 122, 0.6)",
              animation: `pulse ${2 + idx * 0.2}s ease-in-out infinite`,
            }}
          />
        ))}
        <div className="absolute left-[18%] top-1/2 h-px w-[72%] -translate-y-1/2 bg-[#e05c2a]/60" />
      </div>
    );
  }
  return (
    <pre className="overflow-auto rounded-lg border border-[#e05c2a]/40 bg-black/40 p-4 font-mono text-xs text-[#f0ede8]/90">
      <code>{`use anchor_lang::prelude::*;\n\n#[program]\npub mod velocity {\n  pub fn execute(ctx: Context<Exec>) -> Result<()> {\n    msg!("The chain doesn't stop.");\n    Ok(())\n  }\n}`}</code>
    </pre>
  );
}

export function JourneyStep({ step, active }: Props) {
  return (
    <article
      className={`absolute inset-0 flex flex-col justify-center gap-5 transition-all duration-500 ${
        active
          ? "translate-x-0 opacity-100"
          : "pointer-events-none translate-x-8 opacity-0"
      }`}
    >
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#f5c97a]/80">
        {step.era}
      </p>
      <h3 className="text-3xl font-semibold text-[#f0ede8] md:text-5xl">
        {step.title}
      </h3>
      <p className="max-w-2xl text-[#f0ede8]/75 md:text-lg">{step.text}</p>
      <StepVisual variant={step.visual} />
    </article>
  );
}
