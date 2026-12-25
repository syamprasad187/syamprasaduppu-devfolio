import React from 'react';

const certifications = [
  {
    name: "AWS Certified Cloud Practitioner",
    url: "https://cp.certmetrics.com/amazon/en/public/verify/credential/993970be575e4bbcaa9d37821968f499"
  },
  {
    name: "Red Hat Certified Enterprise Application Developer",
    url: "https://www.credly.com/badges/4db1f9a7-e4ab-4e7f-8d7b-9e39332606d9/public_url"
  },
  {
    name: "Wipro TalentNext Java Full Stack"
  }
];

export default function Certifications() {
  return (
    <section className="py-12 px-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white" id="certifications">
      <h2 className="text-3xl font-bold mb-6">Global Certifications</h2>
      <div className="space-y-4">
        {certifications.map((cert, idx) => (
          <div key={idx} className="bg-indigo-100 dark:bg-indigo-900 rounded-lg p-4 flex flex-col md:flex-row md:items-center md:justify-between shadow">
            <span className="text-lg font-medium mb-2 md:mb-0">{cert.name}</span>
            {cert.url && (
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1 rounded-full text-sm font-semibold transition"
              >
                View Credential
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
