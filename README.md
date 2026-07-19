# Esvar Portfolio — Next.js Export

## Setup

```bash
pnpm install     # or npm install
pnpm dev         # or npm run dev
```

Opens at http://localhost:5000

## Deploy

Push this folder to a GitHub repo, then import it in Vercel (vercel.com) — it auto-detects Next.js.
No config needed.

## Contact Form — EmailJS Setup

The "Send Message" button on the Contact section sends real emails to **esvarsai99@gmail.com** using
[EmailJS](https://www.emailjs.com) — no backend server needed.

### 1. Create an EmailJS account
Go to https://www.emailjs.com → **Sign Up** (free tier: 200 emails/month).

### 2. Connect Gmail
- In the EmailJS dashboard → **Email Services** → **Add New Service**
- Choose **Gmail** → sign in with `esvarsai99@gmail.com` → allow access
- This creates a **Service ID** (e.g. `service_abc1234`) — copy it

### 3. Create an Email Template
- Go to **Email Templates** → **Create New Template**
- Set the template body to:
  ```
  New Portfolio Contact

  Name: {{from_name}}
  Email: {{from_email}}
  Subject: {{subject}}

  Message:
  {{message}}

  Reply To:
  {{reply_to}}
  ```
- Set "To Email" field (in template settings) to `esvarsai99@gmail.com`
- Set "Reply To" field to `{{reply_to}}` so you can hit reply directly to the sender
- Save → copy the **Template ID** (e.g. `template_xyz789`)

### 4. Get your Public Key
- Go to **Account** → **General** → copy the **Public Key** (e.g. `AbCdEfGhIjKlMnOp`)

### 5. Create your `.env.local` file
In the project root, copy `.env.example` to `.env.local` and fill in your real values:
```bash
cp .env.example .env.local
```
```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_abc1234
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xyz789
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=AbCdEfGhIjKlMnOp
```
> Note: this project uses Next.js, so client-exposed env vars must be prefixed `NEXT_PUBLIC_`
> (Vite projects use a `VITE_` prefix instead — the prefix depends on the build tool, not EmailJS).

### 6. Test locally
```bash
pnpm install
pnpm dev
```
Open the Contact section, fill the form, click **Send Message**. You should see a success message
and receive the email at esvarsai99@gmail.com within a few seconds.

### 7. Deploy

**Vercel**
- Push this repo to GitHub → import in Vercel → in **Project Settings → Environment Variables**,
  add the same 3 `NEXT_PUBLIC_EMAILJS_*` variables → redeploy.

**Netlify**
- Push to GitHub → **New site from Git** → in **Site Settings → Environment Variables**, add the
  same 3 variables → redeploy. (Use the Next.js Netlify plugin if prompted.)

**GitHub Pages**
- GitHub Pages only serves static files and can't inject server-side env vars at runtime — for a
  static export (`next export`), you'd need to bake the keys in at build time via GitHub Actions
  repo secrets, or use Vercel/Netlify instead (recommended, and free).



## Before going live — replace these placeholders

| What | Where | File |
|---|---|---|
| Portrait photo | Profile card circle | `components/Portfolio.jsx` — search "Your photo here" |
| Resume PDF | Add real file at `public/resume.pdf` | Already linked in Hero + Profile card |
| Project demo videos | Case study modal | search "Demo slot wired" |
| Project screenshots | Case study modal | search "Screenshot placeholder" |
| Internship certificates / reports / PPTs | Internship expand view | search "Coming Soon" |
| Certification proof (click-to-view) | Verified Credentials section | search "certifications.map" |
| Favicon + OG image | `app/layout.jsx` metadata + `public/favicon.ico` | — |

## Structure

```
app/
  layout.jsx      -> root layout + metadata
  page.jsx         -> renders <Portfolio />
components/
  Portfolio.jsx     -> the entire single-file portfolio (all sections + design tokens)
```

All design tokens (colors, spacing) live at the top of `Portfolio.jsx` in the `C` object —
change them there to re-theme the whole site at once.
