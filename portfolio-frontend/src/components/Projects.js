import React from 'react';

const projects = [
  {
    title: "Campus Recruitment Management System",
    duration: "Jan 2024 - May 2024",
    description: "A scalable recruitment solution to simplify the hiring process for colleges and recruiters.",
    role: "Backend Developer - Implemented APIs, JWT Auth, and MongoDB logic.",
    bullets: [
      "Built secure authentication using JWT and bcrypt for student and recruiter roles.",
      "Designed over 50 UI components in React.js and improved load times by 30% using Redux.",
      "Integrated RESTful microservices for registration, job posting, and resume management."
    ],
    tech: ["React", "Redux", "Bootstrap", "Node.js", "MongoDB", "JWT", "bcrypt", "REST APIs", "Microservices"],
    github: "https://github.com/syamprasad187/Campus-Recruitment-System",
    live: "https://campus-recruitment-sys.vercel.app",
    image: "/images/crms.png",
    impact: "Streamlined recruitment for multiple colleges with up to 500+ user accounts tested."
  },
  {
    title: "AgroMart",
    duration: "Aug 2024 - Dec 2024",
    description: "A microservices-based agri-commerce platform connecting rural farmers to global buyers.",
    role: "Backend Developer - Developed Spring Boot services and optimized MySQL queries.",
    bullets: [
      "Optimized product filtering, order flow, and inventory sync, improving transaction efficiency by 50%.",
      "Integrated real-time messaging and notification system using WebSockets.",
      "Built modular services for Buyer, Farmer, and Admin roles."
    ],
    tech: ["React.js", "Spring Boot", "Bootstrap", "MySQL", "Microservices"],
    github: "https://github.com/syamprasad187/AgroMart-SpringBoot",
    live: "https://agromart-client.vercel.app",
    image: "/images/agromart.png",
    impact: "Tested with sample data for 1000+ transactions, improving usability across roles."
  },
  {
    title: "Cloud Based Secure Web Application Firewall with ML-Powered Threat Detection",
    duration: "Feb 2025 - Present",
    description: "A cloud-hosted WAF using Flask and AWS to detect and block malicious web traffic.",
    role: "Full-Stack Developer - Independently built both frontend (HTML/CSS) and backend (Flask + ML).",
    bullets: [
      "Trained a machine learning model on 2000+ HTTP requests, achieving 85% threat detection accuracy.",
      "Deployed API with AWS Elastic Beanstalk and automated IP blocking using AWS Lambda.",
      "Created a monitoring dashboard using pandas, scikit-learn, and Postman tests."
    ],
    tech: ["Python (Flask)", "AWS Elastic Beanstalk", "scikit-learn", "HTML", "CSS", "Postman", "pandas", "numpy"],
    github: "https://github.com/syamprasad187/cloud-secure-waf",
    live: "https://waf-ml.aws-example.com",
    image: "/images/waf.png",
    impact: "Improved protection against SQLi and XSS attacks by 85% in test environments."
  }
];

export default function Projects() {
  return (
    <section className="py-12 px-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white" id="projects">
      <h2 className="text-3xl font-bold mb-6">Projects</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((proj, idx) => (
          <div key={idx} className="bg-indigo-50 dark:bg-indigo-900 rounded-lg p-6 shadow-lg hover:scale-105 transition-transform">
            <img src={proj.image} alt={`${proj.title} screenshot`} className="rounded mb-4 w-full h-48 object-cover"/>
            <h3 className="font-bold text-xl mb-1">{proj.title}</h3>
            <p className="text-sm italic mb-2">{proj.duration}</p>
            <p className="mb-2">{proj.description}</p>
            <p className="mb-2 font-semibold">{proj.role}</p>
            <ul className="list-disc list-inside mb-2">
              {proj.bullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
            <div className="flex flex-wrap gap-2 mb-2">
              {proj.tech.map((t, i) => (
                <span key={i} className="bg-indigo-200 dark:bg-indigo-700 text-indigo-900 dark:text-indigo-100 px-2 py-1 rounded text-xs">
                  {t}
                </span>
              ))}
            </div>
            <p className="mb-2 text-sm text-green-700 dark:text-green-300 font-medium">{proj.impact}</p>
            <div className="flex gap-4 mt-4">
  <a
    href={proj.github}
    target="_blank"
    rel="noopener noreferrer"
    className="bg-gray-800 text-white dark:bg-gray-200 dark:text-black px-4 py-1 rounded-full text-sm font-medium hover:bg-gray-700 dark:hover:bg-gray-300 transition-colors"
  >
    GitHub
  </a>
  <a
    href={proj.live}
    target="_blank"
    rel="noopener noreferrer"
    className="bg-green-600 text-white px-4 py-1 rounded-full text-sm font-medium hover:bg-green-700 transition-colors"
  >
    Live Demo
  </a>
</div>

          </div>
        ))}
      </div>
    </section>
  );
}
