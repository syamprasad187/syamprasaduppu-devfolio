import React from 'react';
import { GraduationCap } from 'lucide-react';

const education = [
  {
    degree: "Bachelor of Technology in Computer Science and Engineering",
    period: "2022–2026",
    org: "Koneru Lakshmaiah Education Foundation, Guntur, Andhra Pradesh",
    cgpa: "9.14"
  },
  {
    degree: "Higher Secondary Certificate",
    period: "2020–2022",
    org: "SR Junior College, Vijayawada, Andhra Pradesh",
    cgpa: "8.38"
  },
  {
    degree: "Secondary School Certificate",
    period: "2019–2020",
    org: "Swarna Bharathi Smart (EM) HS, Vijayawada, Andhra Pradesh",
    cgpa: "9.43"
  }
];

export default function Education() {
  return (
    <section className="py-12 px-4 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100" id="education">
      <h2 className="text-3xl font-bold mb-8">Education</h2>
      <div className="relative border-l-4 border-indigo-500 dark:border-indigo-400 ml-4 space-y-10">
        {education.map((edu, idx) => (
          <div key={idx} className="relative pl-8">
            <div className="absolute left-[-13px] top-1 w-6 h-6 rounded-full bg-indigo-500 dark:bg-indigo-400 flex items-center justify-center text-white">
              <GraduationCap size={16} />
            </div>
            <div className="bg-indigo-50 dark:bg-indigo-800 rounded-lg p-4 shadow-md">
              <h3 className="font-semibold text-lg">{edu.degree}</h3>
              <div className="text-sm text-indigo-700 dark:text-indigo-300">{edu.org}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">{edu.period}</div>
              <div className="text-sm">CGPA: {edu.cgpa}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
