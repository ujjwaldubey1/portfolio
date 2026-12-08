"use client";

export function Education() {
  return (
    <section id="education" className="py-20 md:py-32 px-6 md:px-12 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">
          Education
        </h2>
        <div className="bg-white p-8 rounded-lg border border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Bachelor of Engineering in AI & Machine Learning
          </h3>
          <div className="text-gray-600 mb-4">
            Universal College of Engineering • 2022 – 2026
          </div>
          <p className="text-gray-700 leading-relaxed">
            Relevant coursework: Data Structures & Algorithms, Database Management Systems, 
            Software Engineering, Computer Networks
          </p>
        </div>
      </div>
    </section>
  );
}
