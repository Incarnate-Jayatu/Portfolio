// Vercel serverless function: POST /api/contact
// Sends the visitor's message to your inbox through Resend (https://resend.com).
// Required env var: RESEND_API_KEY   Optional: CONTACT_TO, CONTACT_FROM

const hits = new Map(); // best-effort, per-instance rate limit (IP -> timestamps)
const WINDOW_MS = 10 * 60 * 1000, MAX_HITS = 5;

const clean = (v, max) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = typeof req.body === 'string' ? safeParse(req.body) : (req.body || {});

  // Spam traps: honeypot field filled, or form submitted impossibly fast.
  if (body.website || Number(body.elapsed) < 2000) return res.status(200).json({ ok: true });

  // Rate limit
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < WINDOW_MS);
  if (recent.length >= MAX_HITS) return res.status(429).json({ error: 'Too many messages. Please try again later.' });
  recent.push(now); hits.set(ip, recent);

  // Validate
  const name = clean(body.name, 80);
  const email = clean(body.email, 120);
  const message = String(body.message ?? '').trim().slice(0, 2000);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
    return res.status(400).json({ error: 'Please provide a name, a valid email and a message.' });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) return res.status(500).json({ error: 'Contact service is not configured.' });

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || 'Portfolio Contact <onboarding@resend.dev>',
        to: [process.env.CONTACT_TO || 'jayatu29@gmail.com'],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`
      })
    });
    if (!r.ok) {
      console.error('Resend error', r.status, await r.text());
      return res.status(502).json({ error: 'Could not send the message.' });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(502).json({ error: 'Could not send the message.' });
  }
};

function safeParse(s) { try { return JSON.parse(s); } catch { return {}; } }
