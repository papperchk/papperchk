# papperchk — Custom Corporate Planners & Productivity Diaries

> **Small details. Big stories.**  
> The 2027 collection for teams of 500+.

An editorial, high-performance web experience for **papperchk**, featuring interactive 3D planner inspection, role-specific systems, a high-resolution 2.4× magnifier specs viewer, and real-time lead capture directly connected to Google Sheets.

---

## ✨ Features

- **Interactive 3D Planner Previews**: Realistic CSS 3D perspective book tilts and page peek interactions.
- **Specifications Modal with 2.4× Loupe Magnifier**: Full-screen modal with tabs toggling between Front Cover and Inside Pages, featuring an interactive loupe magnifying fine paper textures, layout columns, and typography.
- **Role-Specific Planner Showcase**:
  - *The Universal Planner* (Company-wide teams, onboarding, corporate gifting)
  - *The C-Suite Strategy Journal* (CEOs, CXOs, leadership teams)
  - *The Startup Notebook, Founder Edition* (Founders, startup cohorts)
  - *The Event Planner* (Event agencies, coordinators, stylists)
  - *Bespoke Planner Studio* (Custom-designed niche systems from scratch)
- **Cover Finish & Color Customizer**: Live interactive colorway and typography preview.
- **Google Sheets Lead Integration**: Inquiries stream directly into Google Sheets via Google Apps Script without third-party dependencies, alongside a resilient `localStorage` backup.
- **Ultra-Fast Zero-Dependency Architecture**: Pure semantic HTML5, modern CSS, and vanilla JavaScript for sub-second page loads.

---

## 📁 Repository Structure

```text
├── index.html                   # Main production website
├── vercel.json                  # Vercel deployment configuration
├── google-apps-script.gs        # Google Apps Script code bound to Google Sheets
├── google-apps-script.js        # JavaScript reference for the Sheets webhook
├── images/                      # Optimized image assets & logo
│   ├── logo.png                 # Monogram brandmark
│   ├── *-cover.jpg              # High-res front covers
│   └── *-spread.jpg             # High-res inner spreads
├── Products/                    # High-definition collection assets
└── .gitignore                   # Ignored files (.DS_Store, cache, etc.)
```

---

## 🚀 Deployment

### Deploy on Vercel
This repository is configured for one-click deployment on [Vercel](https://vercel.com):

1. Go to [vercel.com/new](https://vercel.com/new).
2. Connect your GitHub account and import this repository.
3. Keep the default settings (Framework Preset: **Other**, Root Directory: `./`).
4. Click **Deploy**.

### Custom Domain (`papperchk.com`)
Once deployed on Vercel:
1. Navigate to **Project Settings** → **Domains**.
2. Enter `papperchk.com` and `www.papperchk.com`.
3. Add the Vercel DNS records (`A` record pointing to `76.76.21.21` and `CNAME` pointing to `cname.vercel-dns.com`) at your domain registrar.
