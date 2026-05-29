import { journeySteps } from "@/lib/journey-data";

type Props = {
  activeStep: number;
};

export function TimelineRail({ activeStep }: Props) {
  return (
    <div className="relative flex h-full min-h-[320px] w-full max-w-[240px] flex-col justify-between py-4">
      <div className="absolute left-3 top-8 h-[calc(100%-4rem)] w-px bg-gradient-to-b from-[#e05c2a]/80 via-[#5a5a5a]/70 to-[#5a5a5a]/20" />
      {journeySteps.map((step, index) => {
        const isActive = index === activeStep;
        const isDone = index < activeStep;
        return (
          <div key={step.id} className="relative pl-10">
            <span
              className={`absolute left-0 top-1 h-6 w-6 rounded-full border transition ${
                isActive
                  ? "border-[#f5c97a] bg-[#e05c2a] shadow-glow-lg"
                  : isDone
                  ? "border-[#e05c2a]/70 bg-[#e05c2a]/50 shadow-glow"
                  : "border-[#5a5a5a] bg-[#1b1b1b]"
              }`}
            />
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f5c97a]/80">
              {step.era}
            </p>
            <p className="mt-1 text-sm text-[#f0ede8]/85">{step.title}</p>
          </div>
        );
      })}
    </div>
  );
}
