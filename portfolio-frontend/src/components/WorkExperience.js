import React from 'react';
import { BriefcaseIcon, CalendarIcon, MapPinIcon } from '@heroicons/react/24/solid';

const experiences = [
  {
    title: "Backend Engineer Intern",
    period: "Feb 2026 – Oct 2026",
    org: "PharmEasy (Threpsi Solutions Private Limited)",
    location: "Bengaluru, India",
    bullets: [
      "Developed and shipped production backend features as part of the B2C Consumer Pre-Cart team.",
      "Integrated Citrus Ads to serve sponsored products across search and product pages, generating ₹20 lakh/month in ad revenue.",
      "Built search-intent-based cross-sell banners backed by MongoDB, letting the business team update content without app releases.",
      "Added a pack-size subtitle during catalog ingestion, published it to Elasticsearch via Kafka, and backfilled 5+ lakh products in phased batches.",
      "Implemented a webhook flow routing corporate camp orders to a partner's new OMS, handling 300–500 orders daily.",
      "Built a batch Dimension Update API for the warehouse team, eliminating manual corrections and preventing packaging errors.",
      "Embedded offer and best-price data into diagnostics product page APIs, reducing network round trips and improving load time."
    ]
  },
  {
    title: "AWS AI-ML Virtual Internship",
    period: "Jan 2024 – Mar 2024",
    org: "APSCHE-Eduskills",
    location: "Remote",
    bullets: [
      "Proficient in AWS services including EC2, S3, RDS, Lambda, IAM, VPC, and related cloud computing components.",
      "Solid understanding of AWS Well-Architected Framework with focus on security, performance, and cost optimization best practices."
    ]
  }
];

export default function WorkExperience() {
  return (
    <section className="py-12 px-4 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white" id="experience">
      <h2 className="text-3xl font-bold mb-10 text-left">Work Experience</h2>
      <div className="relative border-l-2 border-indigo-500 dark:border-indigo-300 ml-4 space-y-10">
        {experiences.map((exp, idx) => (
          <div key={idx} className="relative pl-6 group" data-aos="fade-up">
            <div className="absolute -left-3 top-1 w-6 h-6 bg-indigo-600 dark:bg-indigo-400 rounded-full border-4 border-white dark:border-gray-900 group-hover:scale-110 transition-transform" />
            <div className="bg-white dark:bg-indigo-950 p-6 rounded-lg shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                <div className="flex items-start gap-3">
                  <BriefcaseIcon className="h-5 w-5 mt-1 shrink-0 text-indigo-600 dark:text-indigo-300" />
                  <div>
                    <h3 className="font-semibold text-lg">{exp.title}</h3>
                    <p className="text-indigo-700 dark:text-indigo-300">{exp.org}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-1 shrink-0 pl-8 sm:pl-0 text-sm text-gray-600 dark:text-gray-300">
                  <span className="flex items-center gap-2">
                    <CalendarIcon className="h-4 w-4 shrink-0" />
                    {exp.period}
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPinIcon className="h-4 w-4 shrink-0" />
                    {exp.location}
                  </span>
                </div>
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
