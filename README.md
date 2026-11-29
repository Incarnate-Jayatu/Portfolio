# Jayatu Bhattad — Portfolio

Static site (HTML/CSS/JS) plus one serverless function (`api/contact.js`) that powers the contact form.

## Contact form setup (Vercel)
1. Create a free account at https://resend.com **using jayatu29@gmail.com** and create an API key.
2. In Vercel: Project -> Settings -> Environment Variables, add:
   - `RESEND_API_KEY` = your key
   - `CONTACT_TO` = jayatu29@gmail.com (optional, this is the default)
3. Redeploy. Messages arrive in your Gmail inbox; hitting Reply answers the visitor.

Notes: with Resend's default sender (`onboarding@resend.dev`) mail can only be delivered to the email you signed up with, which is what we want here. To send from your own domain later, verify it in Resend and set `CONTACT_FROM`.
The function ignores honeypot/too-fast submissions and rate-limits to 5 messages per 10 minutes per IP (best effort).
This only works on Vercel (or another host that runs `/api` functions), not on GitHub Pages.

Local test: `npx vercel dev` (with a `.env.local` copied from `.env.example`).
