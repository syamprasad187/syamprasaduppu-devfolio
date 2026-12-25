import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = process.env.NODE_ENV === 'development'
  ? 'http://localhost:5000'
  : 'https://syamprasaduppu-devfolio.onrender.com';
const CONTACT_EMAIL = 'syamuppu05@gmail.com';
const EMPTY_FORM = { name: '', email: '', message: '' };
const SLOW_NOTICE_DELAY_MS = 5000;
const REQUEST_TIMEOUT_MS = 120000;

const STATUS_TEXT = {
  sending: 'Sending...',
  slow: 'Still sending. The server is waking up, which can take about a minute. Please keep this page open.',
  success: 'Message sent successfully!',
};

const inputClass = 'block w-full mb-4 px-4 py-2 border rounded bg-white dark:bg-gray-800 text-black dark:text-white';

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState('idle');
  const [errorText, setErrorText] = useState('');

  const isSending = status === 'sending' || status === 'slow';

  // The backend sleeps when idle, so wake it before the visitor submits the form.
  useEffect(() => {
    axios.get(`${API_URL}/api/health`).catch(() => {});
  }, []);

  useEffect(() => {
    if (status !== 'sending') return undefined;
    const timer = setTimeout(() => setStatus('slow'), SLOW_NOTICE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [status]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    if (isSending) return;
    setStatus('sending');
    try {
      await axios.post(`${API_URL}/api/contact`, form, { timeout: REQUEST_TIMEOUT_MS });
      setStatus('success');
      setForm(EMPTY_FORM);
    } catch (err) {
      const isInvalidInput = err.response?.status === 400;
      setErrorText(isInvalidInput ? err.response.data.message : '');
      setStatus('error');
    }
  };

  return (
    <section className="py-12 px-4 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100" id="contact">
      <h2 className="text-3xl font-bold mb-6 text-center mx-auto">Let's Connect</h2>
      <form className="max-w-lg mx-auto bg-white dark:bg-gray-900 p-8 rounded shadow" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          aria-label="Your Name"
          autoComplete="name"
          maxLength={100}
          className={inputClass}
          value={form.name}
          onChange={handleChange}
          disabled={isSending}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          aria-label="Your Email"
          autoComplete="email"
          maxLength={254}
          className={inputClass}
          value={form.email}
          onChange={handleChange}
          disabled={isSending}
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          aria-label="Your Message"
          rows={4}
          maxLength={5000}
          className={inputClass}
          value={form.message}
          onChange={handleChange}
          disabled={isSending}
          required
        />
        <button
          type="submit"
          disabled={isSending}
          className="bg-indigo-700 text-white px-6 py-2 rounded hover:bg-indigo-900 transition disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSending ? 'Sending...' : 'Send'}
        </button>
        <div className="mt-4 text-center" role="status">
          {STATUS_TEXT[status]}
          {status === 'error' && (errorText || (
            <>
              Your message could not be sent. Please email me at{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a>.
            </>
          ))}
        </div>
      </form>
    </section>
  );
}
