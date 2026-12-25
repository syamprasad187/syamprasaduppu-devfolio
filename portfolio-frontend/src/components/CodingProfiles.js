import React from 'react';
import { ExternalLink } from 'lucide-react';

const profiles = [
  { name: "LeetCode", url: "https://leetcode.com/u/syam_2200032532/" },
  { name: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/profile/syamprasaduppu19" },
  { name: "Codeforces", url: "https://codeforces.com/profile/SyamPrasadUppu" }
];

export default function CodingProfiles() {
  return (
    <section className="py-12 px-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white" id="coding-profiles">
      <h2 className="text-3xl font-bold mb-6">Coding Profiles</h2>
      <div className="grid sm:grid-cols-3 gap-4">
        {profiles.map(profile => (
          <a
            key={profile.name}
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-indigo-100 dark:bg-indigo-900 hover:bg-indigo-200 dark:hover:bg-indigo-800 rounded-lg p-4 shadow flex items-center justify-between text-lg font-medium transition"
          >
            {profile.name}
            <ExternalLink size={18} aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}
