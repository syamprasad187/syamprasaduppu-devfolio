import React from 'react';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-indigo-900 to-indigo-600 text-white py-16 px-6" id="hero">
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center space-y-6">
        
        {/* Profile Image */}
        <img 
          src="/syamprasaduppu.jpg" 
          alt="Syam Prasad" 
          className="w-40 h-40 rounded-full border-4 border-white shadow-lg object-cover"
        />

        {/* Name and Title */}
        <h1 className="text-4xl font-extrabold">Syam Prasad Uppu</h1>
        <p className="text-lg font-medium">
          Former Backend Engineer Intern at PharmEasy
        </p>

        {/* Social Links */}
        <div className="flex flex-wrap justify-center items-center gap-6 mt-2">
          <a 
            href="https://github.com/syamprasad187" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center space-x-2 hover:underline"
          >
            <Github size={20} />
            <span>GitHub</span>
          </a>
          <a 
            href="https://www.linkedin.com/in/syamprasaduppu" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center space-x-2 hover:underline"
          >
            <Linkedin size={20} />
            <span>LinkedIn</span>
          </a>
          <a 
            href="mailto:syamuppu05@gmail.com" 
            className="flex items-center space-x-2 hover:underline"
          >
            <Mail size={20} />
            <span>Email</span>
          </a>
          <div className="flex items-center space-x-2">
            <Phone size={20} />
            <span>+91-9573905893</span>
          </div>
        </div>
      </div>
    </section>
  );
}
