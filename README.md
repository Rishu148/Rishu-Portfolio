# Rishu Portfolio v2 🚀

Pro-level personal portfolio built with **React + Vite + Tailwind CSS**.

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## 🏗️ Build for Production

```bash
npm run build
npm run preview
```

## 📁 Folder Structure

```
rishu-portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Nav.jsx          # Fixed navbar with active section detection
│   │   │   └── Footer.jsx       # 4-column footer
│   │   ├── sections/
│   │   │   ├── Hero.jsx         # Hero with scramble + code animation
│   │   │   ├── About.jsx        # Bio, traits, timeline
│   │   │   ├── Projects.jsx     # Featured + project cards
│   │   │   ├── Skills.jsx       # Animated skill bars + tech stack
│   │   │   ├── Services.jsx     # 3 service cards
│   │   │   ├── Testimonials.jsx # Client reviews
│   │   │   └── Contact.jsx      # Contact form + links
│   │   └── ui/
│   │       ├── Blob.jsx         # Ambient background blob
│   │       └── SectionHeader.jsx
│   ├── data/
│   │   └── index.js             # ← All content lives here
│   ├── hooks/
│   │   ├── useCursor.js         # Custom cursor logic
│   │   ├── useReveal.js         # Scroll reveal (IntersectionObserver)
│   │   ├── useScramble.js       # Text scramble effect
│   │   ├── useSkillBars.js      # Skill bar animation trigger
│   │   └── useActiveSection.js  # Nav active link tracking
│   ├── utils/
│   │   └── scroll.js            # Smooth scroll helpers
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                # Global styles + CSS variables
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## ✏️ Customise Your Content

**All content is in one place:** `src/data/index.js`

Update these exports:
- `INFO` — name, email, socials
- `PROJECTS` — your projects
- `SKILLS` — skill names + percentages
- `SERVICES` — what you offer
- `TESTIMONIALS` — client reviews
- `TIMELINE` — your work history

## 🎨 Features

- ✅ Custom animated cursor (desktop)
- ✅ Scramble text effect on hero
- ✅ Typewriter code animation
- ✅ Scroll reveal on all sections
- ✅ Animated skill bars (triggered on scroll)
- ✅ Marquee ticker
- ✅ Project cards with hover effects
- ✅ 7 sections: Hero, About, Projects, Skills, Services, Testimonials, Contact
- ✅ Responsive (mobile-first)
- ✅ Ambient animated blobs
- ✅ Noise grain overlay
- ✅ Custom scrollbar
- ✅ Active nav link tracking

## 🛠️ Tech Stack

- React 18
- Vite 5
- Tailwind CSS 3
- Google Fonts (Bebas Neue, DM Sans, Fira Code, Syne)
