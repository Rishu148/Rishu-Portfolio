// ─── All portfolio content ──────────────────────────────────────────────────

export const INFO = {
  name:      'Rishu',
  shortName: 'R.DEV',
  role:      'Full-Stack Developer',
  tagline:   'I build fast, scalable web apps with obsessive attention to detail.',
  location:  'India',
  email:     'dhakedroopkishor@gmail.com',
  site:      'rishu.dev',
  available: true,
  replyTime: '24h',
  socials: {
    github:   'https://github.com/rishu148',
    linkedin: 'https://linkedin.com/in/rishu',
    twitter:  'https://twitter.com/rishu_dev',
    dribbble: 'https://dribbble.com/rishu',
  },
}

export const STACK = [
   'HTML', 'CSS', 'JAVASCRIPT', 'React',  'Tailwind CSS', 'Node.js', 'EXPRESS.JS',
   'Docker', 
]

export const STATS = [
  { value: '1+',  label: 'Years Exp' },
  { value: '4+', label: 'Projects'  },
  { value: '∞',   label: 'Coffee'    },
]

export const MQ_ITEMS = [
  'Open to Work', 'Full-Stack Dev', 'React · Node · TypeScript',
  'Clean Code · Fast Delivery', 'Available Worldwide',
  "Let's Build Together", 'Pixel-Perfect UI', 'Scalable Backends',
]

export const HERO_CODE = [
  { lineNum: 1, tokens: [{ type: 'comment',     value: '// crafting digital experiences' }] },
  { lineNum: 2, tokens: [{ type: 'keyword',     value: 'const' }, { type: 'punctuation', value: ' ' }, { type: 'variable', value: 'dev' }, { type: 'punctuation', value: ' = {' }] },
  { lineNum: 3, tokens: [{ type: 'punctuation', value: '  ' }, { type: 'property', value: 'name' }, { type: 'punctuation', value: ': ' }, { type: 'string', value: '"Rishu"' }, { type: 'punctuation', value: ',' }] },
  { lineNum: 4, tokens: [{ type: 'punctuation', value: '  ' }, { type: 'property', value: 'stack' }, { type: 'punctuation', value: ': [' }, { type: 'string', value: '"React"' }, { type: 'punctuation', value: ', ' }, { type: 'string', value: '"Node"' }, { type: 'punctuation', value: ', ' }, { type: 'string', value: '"jS"' }, { type: 'punctuation', value: '],' }] },
  { lineNum: 5, tokens: [{ type: 'punctuation', value: '  ' }, { type: 'property', value: 'loves' }, { type: 'punctuation', value: ': ' }, { type: 'string', value: '"clean code"' }, { type: 'punctuation', value: ',' }] },
  { lineNum: 6, tokens: [{ type: 'punctuation', value: '  ' }, { type: 'property', value: 'open' }, { type: 'punctuation', value: ': ' }, { type: 'boolean', value: 'true' }, { type: 'punctuation', value: ',' }] },
  { lineNum: 7, tokens: [{ type: 'punctuation', value: '};' }] },
  { lineNum: 8, tokens: [{ type: 'comment',     value: "// let's build something" }] },
  { lineNum: 9, tokens: [{ type: 'function',    value: 'ship' }, { type: 'punctuation', value: '(' }, { type: 'variable', value: 'dev' }, { type: 'punctuation', value: ', ' }, { type: 'string', value: '"your idea"' }, { type: 'punctuation', value: ');' }] },
]

export const ABOUT_BIO = [
  "I'm a <strong>full-stack developer</strong> based in India with a passion for crafting digital experiences that are both beautiful and blazing fast. I thrive where design meets engineering.",
  'My approach: <strong>understand the problem deeply</strong>, then build the simplest solution that solves it elegantly. I obsess over performance, accessibility, and the tiny details that make users smile.',
  'When not coding: design systems, open source, reverse-engineering things I admire. Constantly learning, always shipping.',
]

export const TRAITS = [
  { icon: '⚡', title: 'Performance',  desc: 'Sub-second loads, optimized bundles, 99+ Lighthouse scores.'         },
  { icon: '🎨', title: 'Design Eye',   desc: 'Pixel-perfect UI with obsessive attention to motion and detail.'      },
  { icon: '🔒', title: 'Security',     desc: 'Auth, encryption, sanitization — never an afterthought.'              },
  { icon: '📦', title: 'Clean Code',   desc: 'SOLID principles, tested, readable abstractions.'                     },
]

export const TIMELINE = [
  // {
  //   period:  '2023 – Present',
  //   role:    'Senior Full-Stack Developer',
  //   company: 'Freelance / Remote',
  //   desc:    'Building high-performance web applications for clients worldwide. Specializing in React, Node.js, and cloud infrastructure.',
  // },
  {
    period:  '2026 – 2027',
    role:    'Full-Stack Developer',
    company: 'Tech Startup',
    desc:    'Led frontend architecture for a SaaS platform serving 50k+ users. Shipped 30+ features from design to production.',
  },
  {
    period:  '2025',
    role:    'Junior Developer',
    company: 'First Job',
    desc:    'Started the journey with HTML, CSS, and JavaScript. Fell in love with React and never looked back.',
  },
]

export const PROJECTS = [
  {
    id:       '01',
    featured: true,
    title:    'Vortex (CRM Application)',
    desc:     'A custom-built Sales CRM designed with a heavy focus on UI/UX and seamless navigation. Developed with MERN stack, it offers a professional environment for managing client relationships with high-end animations and optimized data flow.',
    tags:     ['React', 'Node.js', 'express','MongoDB'],
    demo:     'https://sales-crm-frontend-puce.vercel.app/',
    github:   'https://github.com/rishu148/SalesCrm',
    accent:   '#c8ff00',
  },
  // {
  //   id:       '02',
  //   featured: false,
  //   title:    'AI-Powered Job Board',
  //   desc:     'Smart job matching using embeddings and semantic search. 40% better match rates than keyword search.',
  //   tags:     ['Next.js', 'TypeScript', 'GraphQL', 'OpenAI'],
  //   demo:     '#',
  //   github:   '#',
  //   accent:   '#7b61ff',
  // },
  // {
  //   id:       '03',
  //   featured: false,
  //   title:    'E-Commerce Platform',
  //   desc:     'Full-featured store with inventory management, Stripe payments, and real-time admin dashboard.',
  //   tags:     ['Next.js', 'Stripe', 'Docker', 'Tailwind'],
  //   demo:     '#',
  //   github:   '#',
  //   accent:   '#ff6b35',
  // },
]

export const SKILLS = [
  { name: 'Frontend (React / Tailwind CSS)', pct: 90 },
  { name: 'Backend (Node / Express)',   pct: 80 },
  { name: 'Databases & Caching',        pct: 70 },
  { name: 'DevOps & Cloud (AWS)',        pct: 40 },
  { name: 'UI / Design Systems',        pct: 90 },
]

export const STACK_ICONS = {
  'React':        '⚛️',
  'Next.js':      '▲',
  'TypeScript':   '🔷',
  'Node.js':      '🟢',
  'PostgreSQL':   '🐘',
  'Docker':       '🐳',
  'Tailwind CSS': '🎨',
  'GraphQL':      '◈',
  'Redis':        '⚡',
  'AWS':          '☁️',
}

export const SKILL_STATS = [
  {
    value: "1.5", 
    label: "Year Focused Learning"
  },
  {
    value: "Clean",
    label: "Component Architecture"
  },
  {
    value: "Modern",
    label: "UI/UX Layouts"
  },
  {
    value: "100%", 
    label: "Ready to Deploy"
  }
]

export const SERVICES = [
  {
    num:   '01',
    icon:  '🖥️',
    title: 'Frontend Development',
    desc:  'Blazing-fast, accessible, pixel-perfect interfaces that users love. Every animation purposeful.',
    items: ['React / Next.js Applications', 'Component Libraries & Design Systems', 'Performance Optimization', 'Animation & Micro-interactions'],
  },
  {
    num:   '02',
    icon:  '⚙️',
    title: 'Backend Development',
    desc:  'Scalable APIs and robust server architecture. Clean code, solid testing, production-ready.',
    items: ['REST APIS', 'Database Design & Optimization', 'Auth & Security Implementation', 'Microservices Architecture'],
  },
  // {
  //   num:   '03',
  //   icon:  '☁️',
  //   title: 'DevOps & Cloud',
  //   desc:  'End-to-end deployment pipelines on AWS. CI/CD, containerization, monitoring — fully automated.',
  //   items: ['AWS Infrastructure Setup', 'Docker & Kubernetes', 'CI/CD Pipeline Configuration', 'Performance Monitoring'],
  // },
]


export const CONTACT_LINKS = [
  { 
    icon: '✉',  
    label: 'Email',      
    value: 'dhakedroopkishor@gmail.com',
    href: 'mailto:dhakedroopkishor@gmail.com' 
  },
  { 
    icon: '⌥', 
    label: 'GitHub', 
    value: 'github.com/rishu148', 
    href: 'https://github.com/rishu148' 
  },
  { 
    icon: 'in', 
    label: 'LinkedIn',    
    value: 'linkedin.com/in/rishu',  
    href: 'https://www.linkedin.com/in/rishudhaked/' 
  },
]

export const FOOTER_NAV = ['About', 'Projects', 'Skills', 'Services', 'Contact']
export const FOOTER_SOCIAL = [
  { name: 'GitHub', href: 'https://github.com/rishu148' },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/rishudhaked' },
  { name: 'Twitter / X', href: 'https://twitter.com/dhakedrd26105' },
  // { name: 'Dribbble', href: 'https://dribbble.com/rishu148' }
];
export const SCRAMBLE_CHARS  = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*'
export const SCRAMBLE_TARGET = 'DEVELOPER.'
