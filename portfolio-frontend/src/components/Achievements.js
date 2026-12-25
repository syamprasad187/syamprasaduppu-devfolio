import React from 'react';

const achievements = [
  {
    title: "Qualified All India NCAT (AINCAT'25)",
    details: "Scored 40/60; top 20% nationally among engineering students in an aptitude test covering quantitative, reasoning, and verbal skills.",
    certificateUrl: "https://www.naukri.com/campus/certificates/naukri_campus_ai_ncat_participation_may_2025/v0/683a09dc6c1aa41e163b67c4?utm_source=certificate&utm_medium=copy&utm_campaign=683a09dc6c1aa41e163b67c4"
  }
];

export default function Achievements() {
  return (
    <section className="py-12 px-4 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white" id="achievements">
      <h2 className="text-3xl font-bold mb-6">Achievements</h2>
      <div className="space-y-4">
        {achievements.map((ach, idx) => (
          <div key={idx} className="bg-indigo-100 dark:bg-indigo-900 rounded-lg p-4 shadow flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="mb-2 md:mb-0">
              <h3 className="text-lg font-semibold">{ach.title}</h3>
              <p className="text-sm">{ach.details}</p>
            </div>
            <a
              href={ach.certificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 md:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 rounded-full text-sm font-semibold transition"
            >
              View Certificate
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
