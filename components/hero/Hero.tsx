"use client";

import dynamic from "next/dynamic";
import { TerminalTyping } from "./TerminalTyping";
import { ScanlineOverlay } from "./ScanlineOverlay";

const ParticleField = dynamic(
  () => import("@/components/hero/ParticleField").then((m) => m.ParticleField),
  { ssr: false }
);

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden section-pad pt-28 md:pt-32"
    >
      <ParticleField />
      <ScanlineOverlay />

      <div className="relative z-20 mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
        <div className="space-y-6">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#f5c97a]/80">
            Initializing Ujjwal.exe
          </p>
          <h1 className="text-balance text-4xl font-semibold leading-tight text-[#f0ede8] md:text-7xl">
            Web3 in the dark.
            <span className="block text-[#e05c2a]">Rust at the core.</span>
          </h1>
          <p className="max-w-xl text-lg text-[#f0ede8]/70">
            A cinematic developer log of building trustless systems, one
            Solana program at a time.
          </p>
          <button
            type="button"
            onClick={() =>
              document
                .getElementById("journey")
                ?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
            className="font-mono text-sm uppercase tracking-[0.2em] text-[#e05c2a] transition hover:text-[#f5c97a]"
          >
            [ Explore Journey ↓ ]
          </button>
        </div>
        <TerminalTyping />
      </div>
    </section>
  );
}
