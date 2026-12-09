// Serverless API handler (Vercel / Node) for Model Application & Contact Form
// Requires environment variables:
//   RESEND_API_KEY   - Resend API key (never exposed to frontend)
//   MAINTAINER_EMAIL - Verified recipient email address

interface PortraitPayload {
  filename: string;
  contentType: string;
  base64: string;
  size: number;
}

interface ContactPayload {
  fullName?: string;
  email?: string;
  phone?: string;
  enquiryType?: string;
  message?: string;
  website?: string; // honeypot
  portraits?: PortraitPayload[];
}

const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const MAX_FILES = 5;

export default async function handler(req: { method?: string; body?: ContactPayload }, res: { status: (code: number) => { json: (data: unknown) => void } }) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = req.body || {};

  // Honeypot spam check
  if (body.website && body.website.trim().length > 0) {
    return res.status(200).json({ ok: true });
  }

  const fullName = (body.fullName || '').trim();
  const email = (body.email || '').trim();
  const phone = (body.phone || '').trim();
  const enquiryType = (body.enquiryType || '').trim();
  const message = (body.message || '').trim();
  const portraits = Array.isArray(body.portraits) ? body.portraits : [];

  if (!fullName || !email || !phone || !enquiryType) {
    return res.status(400).json({ error: 'Please complete all required fields.' });
  }

  if (portraits.length > MAX_FILES) {
    return res.status(400).json({ error: `Maximum ${MAX_FILES} portraits allowed.` });
  }

  for (const p of portraits) {
    if (!ALLOWED_TYPES.has(p.contentType) || p.size > MAX_FILE_BYTES) {
      return res.status(400).json({ error: `Invalid file "${p.filename}". Only JPG, PNG, or WebP up to 5 MB are accepted.` });
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  const maintainerEmail = process.env.MAINTAINER_EMAIL;

  if (!apiKey || !maintainerEmail) {
    return res.status(503).json({
      error: 'Email delivery is not configured yet. Set RESEND_API_KEY and MAINTAINER_EMAIL on the server.',
    });
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'MARKANDEYAN Portfolio <onboarding@resend.dev>',
      to: [maintainerEmail],
      reply_to: email,
      subject: `[MARKANDEYAN] ${enquiryType} — ${fullName}`,
      text: [
        `Full Name: ${fullName}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Enquiry Type: ${enquiryType}`,
        `Message: ${message || '(none)'}`,
        `Portraits Attached: ${portraits.length}`,
      ].join('\n'),
      attachments: portraits.map((p) => ({
        filename: p.filename,
        content: p.base64,
      })),
    }),
  });

  if (!response.ok) {
    return res.status(502).json({ error: 'Failed to deliver email via provider.' });
  }

  return res.status(200).json({ ok: true });
}
