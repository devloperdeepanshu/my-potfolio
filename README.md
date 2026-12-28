# Independent Full-Stack Developer Portfolio

Built with **Create React App (`react-scripts` 5, JavaScript)**, **Tailwind CSS v3**, **Framer Motion**, **React Router v6**, and **Lucide React**.

## Quick Start

```bash
npm install --legacy-peer-deps
npm start
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
```

## How to Customize Your Details

1. **Name, Email, WhatsApp, Location, Availability & Social Links**
   - Edit `src/data/siteConfig.js`. Every section (Navbar, Hero, About, Contact, Footer) updates automatically.
2. **Profile Photo**
   - Your uploaded photo is saved at `public/images/profile.jpg`. Replace that file anytime to update your portrait across Hero and About.
3. **Project Screenshots & Live URLs**
   - Create `public/images/projects/` and add your real screenshots (e.g., `swiftdesk.png`).
   - Open `src/data/projects.js` and set `image: '/images/projects/swiftdesk.png'` and `liveUrl: 'https://your-live-url.com'` for any project.
   - Until screenshots are provided, each project displays a custom-crafted dark-mode UI mockup aligned to its real modules.
4. **Services, Expertise & Approach**
   - Edit `src/data/services.js`, `src/data/expertise.js`, and `src/data/approach.js`.
