import React from 'react';

const achievements = [
  {
    title: "HackEasy Season 3, PharmEasy",
    role: "Backend Engineer",
    result: "Top 12 Finalist",
    bullets: [
      "Developed a Dify-based AI Chatflow in EasyBot to generate contextual recommendations for medicine, OTC, and symptom searches.",
      "Worked alongside senior engineering, product, and design leadership as a team, presenting the solution in the final round."
    ]
  }
];

export default function Achievements() {
  return (
    <section className="py-12 px-4 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white" id="achievements">
      <h2 className="text-3xl font-bold mb-6">Achievements</h2>
      <div className="space-y-4">
        {achievements.map((ach, idx) => (
          <div key={idx} className="bg-indigo-100 dark:bg-indigo-900 rounded-lg p-4 shadow">
            <h3 className="text-lg font-semibold">{ach.title}</h3>
            <p className="text-sm text-indigo-700 dark:text-indigo-300 mb-2">{ach.role} | {ach.result}</p>
            <ul className="list-disc list-inside space-y-1 text-sm">
              {ach.bullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
