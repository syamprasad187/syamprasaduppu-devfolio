const express = require('express');
const cors = require('cors');
require('dotenv').config({ quiet: true });

const RESEND_API_URL = 'https://api.resend.com/emails';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_LENGTH = { name: 100, email: 254, message: 5000 };

const { RESEND_API_KEY, MAIL_USER, PORT = 5000 } = process.env;

// Browsers send the origin without a trailing slash, so these must not have one.
const allowedOrigins = [
  'https://syamprasaduppu-devfolio.vercel.app',
  'http://localhost:3000',
];

const app = express();

app.use(cors({
  origin: allowedOrigins,
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
}));
app.use(express.json());

const clean = value => (typeof value === 'string' ? value.trim() : '');

function validate({ name, email, message }) {
  if (!name || !email || !message) return 'Name, email and message are required.';
  if (!EMAIL_PATTERN.test(email)) return 'Please enter a valid email address.';
  if (name.length > MAX_LENGTH.name || email.length > MAX_LENGTH.email) return 'Name or email is too long.';
  if (message.length > MAX_LENGTH.message) return `Message must be under ${MAX_LENGTH.message} characters.`;
  return null;
}

// Uses Resend's HTTPS API because Render's free plan blocks SMTP ports.
async function sendContactEmail({ name, email, message }) {
  const response = await fetch(RESEND_API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: MAIL_USER,
      reply_to: email,
      subject: `Portfolio Contact from ${name.replace(/\s+/g, ' ')}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    }),
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    throw new Error(`Resend responded with ${response.status}: ${await response.text()}`);
  }
}

// The frontend calls this on page load to wake the free Render instance early.
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/contact', async (req, res) => {
  const contact = {
    name: clean(req.body?.name),
    email: clean(req.body?.email),
    message: clean(req.body?.message),
  };

  const validationError = validate(contact);
  if (validationError) {
    return res.status(400).json({ success: false, message: validationError });
  }

  try {
    await sendContactEmail(contact);
    return res.status(200).json({ success: true, message: 'Message sent!' });
  } catch (err) {
    console.error('Error sending email:', err.message);
    return res.status(500).json({ success: false, message: 'Error sending message.' });
  }
});

if (!RESEND_API_KEY || !MAIL_USER) {
  console.warn('RESEND_API_KEY and MAIL_USER must be set for the contact form to work.');
}

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
