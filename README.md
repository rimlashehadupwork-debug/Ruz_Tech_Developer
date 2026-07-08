

## RuzTechDeveloper

A premium, storytelling-driven website for RuzTechDeveloper — a digital agency offering website development, web applications, mobile apps, and desktop applications.

---

## Features

- **3D Animated Background** — Pure Three.js particle system with floating wireframe devices, glowing orbs, and mouse/scroll parallax
- **Scroll-Driven Storytelling** — Sections animate in as you scroll
- **Contact Form** — Sends project inquiries directly to your email via backend API
- **Responsive Design** — Works on all screen sizes
- **Premium Dark Theme** — Cyan/purple gradient aesthetic

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15 + React + TypeScript + Tailwind CSS |
| 3D Engine | Three.js (vanilla, no R3F) |
| Backend | Express + Node.js |
| Email Service | Resend API |
| Deployment | Vercel (frontend) + Railway/Render (backend) |

---

## Project Structure

```
ruztechdeveloper/
├── apps/
│   ├── web/                    # Next.js frontend
│   │   ├── app/
│   │   │   ├── page.tsx        # Main page with all sections
│   │   │   ├── layout.tsx      # Root layout
│   │   │   └── globals.css     # Global styles
│   │   ├── components/
│   │   │   └── three/
│   │   │       ├── VanillaCanvas.tsx   # 3D background scene
│   │   │       └── CanvasLoader.tsx    # Loading spinner
│   │   └── next.config.js
│   └── api/                    # Express backend
│       ├── server.ts           # Server entry point
│       ├── routes/
│       │   └── contact.ts      # Contact form API
│       └── services/
│           └── email.ts        # Resend email service
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Resend API key (for email functionality)

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd ruztechdeveloper
npm install
```

### 2. Configure Environment Variables

Create `apps/api/.env`:

```env
PORT=3001
RESEND_API_KEY=re_your_api_key_here
FROM_EMAIL=projects@ruztechdeveloper.com
TO_EMAIL=your-personal-email@example.com
```

### 3. Run Development Servers

**Terminal 1 — Backend:**
```bash
cd apps/api
npm run dev
# Runs on http://localhost:3001
```

**Terminal 2 — Frontend:**
```bash
cd apps/web
npm run dev
# Runs on http://localhost:3000
```

### 4. Build for Production

```bash
# Frontend
cd apps/web
npm run build

# Backend
cd apps/api
npm run build
```

---

## 3D Background Features

The `VanillaCanvas` component creates a live WebGL scene with:

- **800 cyan particles** — additive blending, slow rotation
- **800 purple particles** — second layer, counter-rotation
- **3 wireframe devices** — floating laptop, phone, desktop icons
- **3 glowing orbs** — pulsing lights with connecting lines
- **Mouse parallax** — camera follows cursor smoothly
- **Scroll parallax** — camera moves with page scroll

All rendered with pure Three.js (no React Three Fiber) to avoid SSR build errors.

---

## Contact Form API

**Endpoint:** `POST http://localhost:3001/api/contact`

**Request Body:**
```json
{
  "name": "Client Name",
  "email": "client@example.com",
  "projectType": "website|webapp|mobile|desktop",
  "message": "Project details..."
}
```

**What Happens:**
1. Client submits form on website
2. Backend validates data with Zod
3. Resend sends email to **you** (business owner) with project details
4. Resend sends confirmation email to **client**

---

## Deployment

### Frontend (Vercel)
```bash
cd apps/web
npx vercel --prod
```

### Backend (Railway/Render)
1. Push `apps/api` to GitHub
2. Connect Railway/Render to repo
3. Add environment variables
4. Deploy

---

## Customization

### Change Colors
Edit `VanillaCanvas.tsx`:
```tsx
// Particle colors
const particlesMaterial = new THREE.PointsMaterial({
  color: '#00f0ff', // Change this
});

// Device colors
const shapeData = [
  { color: '#00f0ff' }, // Laptop
  { color: '#b829dd' }, // Phone
  { color: '#ffd700' }, // Desktop
];
```

### Add More Sections
Edit `page.tsx` and add new `<section>` elements with class `story-section`.

### Change Email Template
Edit `apps/api/services/email.ts` — HTML email template is fully customizable.

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| `d.cache is not a function` | Ensure no `@react-three/fiber` imports exist |
| Build fails on `/_not-found` | Delete `.next` folder and rebuild |
| 3D not showing | Check browser console for WebGL errors |
| Emails not sending | Verify `RESEND_API_KEY` and domain verification |

---

## License

MIT — RuzTechDeveloper 2026

---
