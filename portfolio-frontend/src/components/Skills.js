import React from 'react';

const skills = [
  { category: "Languages", list: ["Java", "Go", "JavaScript"] },
  { category: "Backend", list: ["Spring Boot", "Node.js", "Express.js", "REST APIs", "Microservices", "BFF Architecture"] },
  { category: "Databases & Search", list: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Elasticsearch"] },
  { category: "Messaging & Cloud", list: ["Apache Kafka", "AWS"] },
  { category: "Observability & Monitoring", list: ["Datadog", "Kibana", "Kubernetes Dashboard"] },
  { category: "Developer Tools", list: ["Git", "Postman", "Jenkins"] },
  { category: "AI-Assisted Development", list: ["Cursor IDE", "Claude"] }
];

export default function Skills() {
  return (
    <section className="py-12 px-4 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white" id="skills">
      <h2 className="text-3xl font-bold mb-6">Technical Skills</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {skills.map((skill, idx) => (
          <div key={idx}>
            <h3 className="font-semibold text-lg mb-2">{skill.category}</h3>
            <div className="flex flex-wrap gap-2">
              {skill.list.map((item, i) => (
                <span key={i} className="bg-indigo-200 dark:bg-indigo-700 text-indigo-900 dark:text-indigo-100 px-3 py-1 rounded-full text-sm">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
