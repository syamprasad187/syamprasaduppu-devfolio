import React, { useState } from 'react';

export default function About() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <section className="py-12 px-4 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100" id="about">
      <h2 className="text-3xl font-bold mb-4">About Me</h2>
      <div className="max-w-4xl space-y-4 leading-relaxed">
        <p>
          I am a Backend Engineer who builds scalable, reliable services in Java and Go. At PharmEasy, I delivered production features as part of the B2C Consumer Pre-Cart team, directly impacting the experience of 10 million+ users and contributing to business revenue.
        </p>
        <p>
          I enjoy turning business requirements into well-designed backend systems, and I am particularly interested in distributed systems and scalable architecture.
        </p>
      </div>

      <button 
        onClick={openModal} 
        className="mt-6 inline-block py-2 px-6 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700"
      >
        View Resume
      </button>

      {/* Modal - Only visible if isModalOpen is true */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-3/4 max-w-4xl relative">
            <button 
              onClick={closeModal} 
              className="absolute top-4 right-4 text-gray-600 dark:text-gray-300 hover:text-gray-900"
            >
              X
            </button>
            <h3 className="text-xl font-bold mb-4">Resume</h3>
            <iframe
              src="/Syam_Prasad_Uppu_Resume.pdf"
              width="100%"
              height="600"
              className="border-0"
              title="Resume"
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
}