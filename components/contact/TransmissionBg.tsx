export function TransmissionBg() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      {[0, 1, 2].map((ring) => (
        <span
          key={ring}
          className="absolute h-40 w-40 rounded-full border border-[#e05c2a]/40 animate-pulseRing"
          style={{ animationDelay: `${ring * 800}ms` }}
        />
      ))}
    </div>
  );
}
