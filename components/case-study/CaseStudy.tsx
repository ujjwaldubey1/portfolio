"use client";

export function CaseStudy() {
  return (
    <section id="case-study" className="py-20 md:py-32 px-6 md:px-12 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">
          Featured: AI Outreach System
        </h2>

        <div className="space-y-12">
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">The Problem</h3>
            <p className="text-gray-700 leading-relaxed">
              NxFlowAI needed a scalable way to find and qualify leads, then run personalized multi-channel outreach sequences without manual intervention. The goal was to book meetings with decision-makers at a predictable rate.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">The System</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              Built an end-to-end automated pipeline that:
            </p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex gap-3">
                <span className="text-indigo-600 font-bold">1.</span>
                <span>Finds leads on Google and Google Maps based on targeting criteria</span>
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600 font-bold">2.</span>
                <span>Collects verified emails and phone numbers</span>
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600 font-bold">3.</span>
                <span>Sends a personalized first email tailored to each lead</span>
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600 font-bold">4.</span>
                <span>Runs a 5-day multi-channel sequence:
                  <ul className="mt-2 ml-6 space-y-1 text-sm">
                    <li>• Day 1-2: LinkedIn connection request</li>
                    <li>• Day 3: Follow-up email</li>
                    <li>• Day 4-5: Additional touchpoints</li>
                  </ul>
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-indigo-600 font-bold">5.</span>
                <span>For high-value accounts: custom visual assets paired with tailored messaging</span>
              </li>
            </ul>
          </div>

          <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Results</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="text-sm font-medium text-gray-500 mb-2">Email Outreach</div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Response rate</span>
                    <span className="font-semibold text-gray-900">~20%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Meeting rate</span>
                    <span className="font-semibold text-gray-900">~15%</span>
                  </div>
                </div>
              </div>
              <div>
                <div className="text-sm font-medium text-gray-500 mb-2">LinkedIn Outreach</div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Response rate</span>
                    <span className="font-semibold text-gray-900">30-40%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Meeting rate</span>
                    <span className="font-semibold text-gray-900">20-25%</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Visual campaign response rate</span>
                <span className="font-semibold text-indigo-600 text-lg">~40%</span>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-4">
              Hundreds of emails and LinkedIn messages sent through the system.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
