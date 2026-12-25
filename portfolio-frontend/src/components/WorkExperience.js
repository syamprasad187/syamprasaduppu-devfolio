import React from 'react';
import { BriefcaseIcon, CalendarIcon } from '@heroicons/react/24/solid';

const experiences = [
  {
    title: "Project Team Leader - Java FullStack Development Hackathon",
    period: "Aug - Dec 2024",
    org: "KLEF, Vaddeswaram",
    bullets: [
      "Led the design and development of AGROMART, a microservices-based agri e-commerce platform using React.js, Spring Boot, and MySQL.",
      "Applied mentor insights and user feedback to improve platform usability, enabling streamlined access to agri-products for local farmers."
    ],
    logo: "/logos/klef.png" // optional logo
  },
  {
    title: "AWS AI-ML Virtual Internship",
    period: "Jan - Mar 2024",
    org: "APSCHE-Eduskills (Remote)",
    bullets: [
      "Proficient in AWS services including EC2, S3, RDS, Lambda, IAM, VPC, and related cloud computing components.",
      "Solid understanding of AWS Well-Architected Framework with focus on security, performance, and cost optimization best practices."
    ],
    logo: "/logos/aws.png"
  }
];

export default function WorkExperience() {
  return (
    <section className="py-12 px-4 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white" id="experience">
      <h2 className="text-3xl font-bold mb-10 text-left">Work Experience & Leadership</h2>
      <div className="relative border-l-2 border-indigo-500 dark:border-indigo-300 ml-4 space-y-10">
        {experiences.map((exp, idx) => (
          <div key={idx} className="relative pl-6 group" data-aos="fade-up">
            <div className="absolute -left-3 top-1 w-6 h-6 bg-indigo-600 dark:bg-indigo-400 rounded-full border-4 border-white dark:border-gray-900 group-hover:scale-110 transition-transform" />
            <div className="bg-white dark:bg-indigo-950 p-6 rounded-lg shadow-md">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <BriefcaseIcon className="h-5 w-5 text-indigo-600 dark:text-indigo-300" />
                  <h3 className="font-semibold text-lg">{exp.title}</h3>
                </div>
                {exp.logo && (
                  <img src={exp.logo} alt="org logo" className="h-8 w-auto hidden sm:block" />
                )}
              </div>
              <div className="flex items-center text-sm text-indigo-700 dark:text-indigo-300 mb-3">
                <CalendarIcon className="h-4 w-4 mr-1" />
                <span>{exp.org} | {exp.period}</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-sm">
                {exp.bullets.map((b, i) => <li key={i}>{b}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
