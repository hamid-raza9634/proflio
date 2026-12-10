# Hamid Raza — Premium Developer Portfolio

A responsive Next.js portfolio built from the supplied project brief and the two original photographs.

## Included
- Next.js App Router + JavaScript (no TypeScript)
- Responsive white / charcoal / electric-blue visual system
- Light and dark theme toggle
- Motion-based entrance and section animations with reduced-motion support
- Original supplied workspace and portrait photos (copied without facial edits)
- Ten locally bundled technology SVGs
- Projects, services, learning journey, contact details and CV PDF
- Contact API with server-side validation and honeypot field
- Optional SMTP email delivery
- Metadata, Open Graph basics, sitemap, robots and custom 404 page

## Requirements
- Node.js 20.9 or newer
- npm

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.

The site and all portfolio sections render without MongoDB or Cloudinary. The contact form requires SMTP settings to send email. If SMTP is not configured, it shows a clear setup message; direct email and WhatsApp links remain available.

## Optional contact email setup
Fill these values in `.env.local` using credentials from your chosen email provider:
```env
SMTP_HOST=
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=
SMTP_PASS=
CONTACT_TO=hamid.webdevv@gmail.com
CONTACT_FROM=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```
Never commit `.env.local`. For Vercel, add the same variables under Project Settings → Environment Variables, then redeploy.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository into Vercel.
3. Keep the framework preset as Next.js.
4. Add SMTP environment variables only if you want the contact form to send mail.
5. Set `NEXT_PUBLIC_SITE_URL` to your deployed URL.
6. Deploy.

No MongoDB, Cloudinary or payment gateway is required for this portfolio.

## Personal details
Edit `data/profile.js`, `data/projects.js`, `data/skills.js` and `data/services.js` to update the portfolio content.

## Photos and skills
- `public/images/workspace.png` — supplied workspace photo used in hero
- `public/images/profile.png` — supplied portrait used in About
- `public/images/skills/` — local SVG technology logos

The uploaded photos were copied to the requested paths; the face in the portrait was not regenerated or retouched.

## Project thumbnails and live-site verification
The project cards now use four locally bundled, responsive SVG website-style visual mockups (VELMORA, CHATTERZAPP, TINYURL and AURORA). These are illustrative portfolio thumbnails, not captured screenshots of the deployed websites. Attempts to open the supplied live URLs from the build environment were blocked/unavailable, so the live pages could not be visually verified here. Each card still links directly to the supplied live URL. Replace the SVGs in `public/images/projects/` with genuine screenshots when available.

## CV
`public/resume/hamid-raza-cv.pdf` is a one-page CV generated only from supplied details. It does not invent employment history, dates, certifications or achievements.

## Performance improvements
- Removed the artificial full-screen startup loader.
- Replaced repeated section geometry checks on every scroll event with `IntersectionObserver` for active navigation.
- Reduced motion durations and stagger delays.
- Removed the costly navigation backdrop blur.
- Bundled project thumbnails locally so the project cards do not depend on remote image services.
- Added reduced-motion and touch-device CSS handling.

## Verification status
The project source and local assets are included. Dependencies could not be installed in this environment, so a production build could not be run here. After extracting, run `npm install` and `npm run build` before deployment. The thumbnails are illustrative mockups, not real captured screenshots.
