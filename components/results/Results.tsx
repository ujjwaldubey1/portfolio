"use client";

export function Results() {
  const metrics = [
    { value: "20%", label: "Email Response Rate" },
    { value: "15%", label: "Email Meeting Rate" },
    { value: "30-40%", label: "LinkedIn Response Rate" },
    { value: "20-25%", label: "LinkedIn Meeting Rate" },
    { value: "40%", label: "Visual Campaign Response Rate" },
  ];

  return (
    <section id="results" className="py-16 md:py-24 px-6 md:px-12 bg-indigo-50">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {metrics.map((metric, idx) => (
            <div key={idx} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-indigo-600 mb-2">
                {metric.value}
              </div>
              <div className="text-sm md:text-base text-gray-600">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
