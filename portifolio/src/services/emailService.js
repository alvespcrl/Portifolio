import emailjs from '@emailjs/browser';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export function sendContactMessage({ name, email, message }) {
  const missing = Object.entries({ SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY })
    .filter(([, value]) => !value)
    .map(([key]) => key);

  if (missing.length > 0) {
    return Promise.reject(new Error(`Variáveis ausentes: ${missing.join(', ')}`));
  }

  return emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    { from_name: name, from_email: email, message },
    { publicKey: PUBLIC_KEY },
  );
}