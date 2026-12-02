import { Project, Service, Award, Article, ClientItem, StatItem, EducationItem, ExperienceItem } from '../types';

export const DESIGNER_INFO = {
  name: 'Lokho',
  fullName: 'Lokhonath Kemprai',
  title: 'Multidisciplinary Digital Designer & Art Director',
  discipline: 'DESIGN × VISUAL × UI/UX',
  location: 'Assam, India',
  remoteAvailability: 'Worldwide / Remote',
  status: 'AVAILABLE FOR WORK',
  availabilityQuarter: 'Q3 / Q4 2026',
  email: 'lokhonathkemprai17@gmail.com',
  phone: '+49 (0) 30 8921 4410',
  social: {
    linkedin: 'https://linkedin.com',
    behance: 'https://behance.net',
    instagram: 'https://instagram.com'
  },
  bio: 'I’m a multidisciplinary designer who blends strategy, visual language, and interaction to craft thoughtful digital experiences.',
  philosophy: 'I believe good design is more than how it looks—it’s how it works, feels, and communicates. My approach is rooted in clarity, curiosity, and a deep respect for the people behind every product.'
};

export const MARQUEE_ITEMS = [
  'DESIGN',
  'BRANDING',
  'DEVELOPMENT',
  'STRATEGY',
  'PRODUCT DESIGN',
  'MOTION GRAPHICS',
  'ART DIRECTION',
  'INTERACTIVE EXPERIENCES',
  'TYPOGRAPHIC SYSTEMS',
  'CREATIVE CODING'
];

export const STATS: StatItem[] = [
  {
    value: '08+',
    label: 'YEARS EXPERIENCE',
    sublabel: 'In digital product & art direction'
  },
  {
    value: '54+',
    label: 'PROJECTS COMPLETED',
    sublabel: 'Across 12 global creative industries'
  },
  {
    value: '30+',
    label: 'GLOBAL CLIENTS',
    sublabel: 'From Berlin to Tokyo and New York'
  },
  {
    value: '16',
    label: 'HONORS & AWARDS',
    sublabel: 'AIGA, TDC, FWA & Awwwards'
  }
];

export const AWARDS: Award[] = [
  {
    number: '01',
    title: 'AIGA Modern Digital Excellence',
    project: 'Spatial Typography & Kinetic Engine',
    category: 'PRODUCT DESIGN',
    year: '2026'
  },
  {
    number: '02',
    title: 'Type Directors Club TDC69 Award',
    project: 'MonoForm Generative Typeface System',
    category: 'BRANDING',
    year: '2025'
  },
  {
    number: '03',
    title: 'Awwwards Site of the Month',
    project: 'Kinetics Audio Synthesizer Interface',
    category: 'WEB DESIGN',
    year: '2025'
  },
  {
    number: '04',
    title: 'FWA of the Day & Developer Award',
    project: 'Verox Monolith Architecture Archive',
    category: 'ART DIRECTION',
    year: '2024'
  },
  {
    number: '05',
    title: 'Red Dot: Best of the Best',
    project: 'Chronograph Minimalist Instrument UI',
    category: 'INTERACTION',
    year: '2023'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'project-01',
    number: '01',
    title: 'Recurra Active Recurring Payments Manager',
    subtitle: 'Autonomous recurring expense telemetry, predictive liquidity projections, and smart subscription control',
    category: 'UI/UX',
    categorySlug: 'ui-ux',
    year: '2025',
    role: 'Lead Product Designer & Creative Director',
    client: 'Recurra Inc.',
    image: 'https://i.ibb.co/Wvnh5TqB/01.png',
    secondaryImage: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=1200&auto=format&fit=crop',
    tertiaryImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    shortDescription: 'An editorial-grade web audio console combining tactile brutalist controls with real-time WebGL waveform telemetry.',
    overview: 'Kinetics Sound Labs required a next-generation software interface for their hardware synthesizer emulator. The challenge was bridging the physical tactile feeling of Eurorack patch modules with the boundless flexibility of a modern digital canvas.',
    problem: 'Existing digital audio workstations often crowd user interfaces with skeuomorphic chrome from the 1990s or sterile flat boxes that fail to inspire live musicians and sound designers during performance.',
    process: 'We developed an asymmetric 12-column Swiss typographic grid paired with high-contrast monochrome meters and vivid red-orange trigger indicators. Custom rotary knobs were engineered with mathematical easing to mimic weighted analog pots.',
    outcome: 'Launched to international acclaim among top electronic music producers, increasing platform engagement by 180% and earning AIGA Digital Excellence accolades.',
    metrics: ['+180% User Session Time', '42,000 Active Sound Designers', '4.9/5 Creative Industry Score'],
    tools: ['Figma', 'WebGL / Three.js', 'React', 'Web Audio API', 'After Effects'],
    layoutType: 'full-width',
    link: 'https://www.behance.net/gallery/237205687/Recurra-Active-Recurring-Payments-Manager'
  },
  {
    id: 'project-02',
    number: '02',
    title: 'Hill Zing',
    subtitle: 'From the Hill that gives you Zing — Handcrafted artisanal brand identity & packaging architecture from Haflong',
    category: 'BRANDING & IDENTITY',
    categorySlug: 'branding',
    year: '2025',
    role: 'Brand Identity & Packaging Designer',
    client: 'Hill Zing (Haflong, Dima Hasao)',
    image: 'https://i.ibb.co/Tx5g26kZ/gfdsa-page-0001.jpg',
    secondaryImage: 'https://i.ibb.co/Tx5g26kZ/gfdsa-page-0001.jpg',
    tertiaryImage: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=1200&auto=format&fit=crop',
    shortDescription: 'Handcrafted brand identity, packaging architecture, and cultural storytelling for an authentic Haflong pickle atelier sourcing from regional farmers.',
    overview: 'Hill Zing is a pickle brand hailing from the scenic hills of Haflong, bringing handcrafted flavors of Northeast India to every jar. Each batch is small, carefully made, and packed with authentic taste — from fiery King Chili to prawn, anchovy, chicken, and mixed vegetable pickles.',
    problem: 'Artisanal regional brands from Northeast India often lack a cohesive modern brand system, needing an identity that honors cultural roots (like Shamtho and traditional handwoven Dimasa motifs) while competing effectively on contemporary shelves.',
    process: 'Designed an iconic emblem merging the chili pepper, traditional mortar/jar lid, and the letter H with an orange hue representing spice and warmth. Built comprehensive packaging labels across Sweet & Sour, Original, and Garlic variants.',
    outcome: 'Delivered a complete 8-page brand system, custom packaging suite, and cultural moodboard grounding the brand in Haflong heritage.',
    metrics: ['8-Stage Brand System', 'Haflong Farm-Sourced', '100% Handcrafted Identity'],
    tools: ['Brand Identity', 'Packaging Design', 'Vector Illustration', 'Typography', 'Design Systems'],
    layoutType: 'image-right',
    link: 'https://www.behance.net/gallery/259343001/Hill-Zing'
  },
  {
    id: 'project-03',
    number: '03',
    title: 'Bhorosa',
    subtitle: 'A Service Design Study to Improve Commuter Experience in the Public Transport System of Guwahati',
    category: 'UI/UX',
    categorySlug: 'ui-ux',
    year: '2026',
    role: 'Service & UX Designer (Guided by Prof. Santosh Jagtap)',
    client: 'IIT Guwahati · Thesis Project',
    image: '/images/bhorosa-cover-v2.webp',
    shortDescription: 'A Service Design Study to Improve Commuter Experience in the Public Transport System of Guwahati — grounded in trust and reliance (ভৰসা) for daily bus commuters.',
    overview: 'Bhorosa (ভৰসা, meaning trust or reliance in Assamese) is a thesis project and service design study focused on improving the daily commuter experience in Guwahati’s public bus transport system.',
    problem: 'Daily bus commuters in Guwahati experience unpredictable arrival times, unclear route guidance, and fragmented touchpoints that diminish trust and reliability across public transit.',
    process: 'Conducted contextual field research across Guwahati bus corridors under the guidance of Prof. Santosh Jagtap, mapped end-to-end commuter pain points, and designed a trust-centered service blueprint and UX touchpoints.',
    outcome: 'Delivered a cohesive service design study and commuter experience framework tailored for Guwahati’s public bus network.',
    metrics: ['Guwahati Bus Field Study', 'End-to-End Service Blueprint', 'Commuter Trust Framework'],
    tools: ['Service Design', 'UX Research', 'Field Study', 'UI/UX Prototyping'],
    layoutType: 'image-left',
    link: 'https://www.behance.net/gallery/259341269/BHOROSA'
  }
];

export const SERVICES: Service[] = [
  {
    number: '01',
    title: 'UI/UX & Product Design',
    description: 'Design to us is something magical — we sculpt intuitive user journeys, dense design tokens, and modular product systems engineered for rapid engineering adoption.',
    tags: ['Design Systems', 'Interactive Prototypes', 'SaaS Interfaces', 'Mobile Apps']
  },
  {
    number: '02',
    title: 'Brand Identity & Typography',
    description: 'Every single project is a challenge that we accept eagerly. We craft enduring typographic logos, custom glyphs, printed collateral, and digital guidelines.',
    tags: ['Visual Identity', 'Type Design', 'Art Direction', 'Brand Strategy']
  },
  {
    number: '03',
    title: 'Creative Development & WebGL',
    description: 'Bridging the gap between Figma artboards and shipping production code with buttery 60fps WebGL shaders, micro-interactions, and pristine responsiveness.',
    tags: ['React / Next.js', 'Three.js / WebGL', 'Tailwind CSS', 'Micro-Interactions']
  },
  {
    number: '04',
    title: 'Motion Graphics & 3D Stills',
    description: 'Kinetic typography, abstract spatial compositions, and photorealistic product renderings that breathe personality into static digital spaces.',
    tags: ['Kinetic Typography', 'Blender 3D', 'After Effects', 'Product Renders']
  },
  {
    number: '05',
    title: 'Art & Editorial Direction',
    description: 'Guiding cross-functional creative teams with uncompromising aesthetic taste, photo curation, and narrative pacing reminiscent of independent print journals.',
    tags: ['Editorial Layouts', 'Photo Curation', 'Creative Direction', 'Brand Tone']
  },
  {
    number: '06',
    title: 'Interaction & Sound Scenography',
    description: 'Designing tactile screen responses, satisfying haptic cues, and subtle generative audio feedback that turn software into musical instruments.',
    tags: ['Haptic Feedback', 'Micro-Animations', 'Sound Synthesis', 'Auditory Branding']
  }
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'edu-bachelor',
    number: '01',
    type: 'degree',
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Mechanical Engineering',
    institution: 'Jorhat Engineering College',
    location: 'Jorhat, Assam',
    period: '2017 — 2021',
    grade: 'First Class',
    description: 'Rigorous engineering training in mechanical systems, thermodynamics, machine design, and structural analysis, establishing strong quantitative and systematic problem-solving disciplines.',
    highlights: [
      'Comprehensive study of mechanical design, manufacturing processes, and industrial systems',
      'Hands-on laboratory research in thermal engineering and fluid mechanics'
    ],
    skills: ['Mechanical Systems', 'Machine Design', 'Thermodynamics', 'CAD Modeling', 'Structural Analysis', 'Engineering Fundamentals']
  },
  {
    id: 'edu-master',
    number: '02',
    type: 'degree',
    degree: 'Master of Design (M.Des)',
    field: 'Interaction Design & User Experience',
    institution: 'Indian Institute of Technology',
    location: 'Guwahati, Assam',
    period: '2025 — 2027',
    grade: 'Distinction Honors',
    description: 'Advanced research in human-computer interaction, cognitive ergonomics, complex enterprise design systems, and multi-platform digital product architecture.',
    highlights: [
      'Thesis on Cognitive Load Reduction in Enterprise UI Workflows',
      'Distinction Award for Systemic Interaction Architecture'
    ],
    skills: ['Interaction Design', 'UI/UX Architecture', 'Design Systems', 'Cognitive Ergonomics', 'Prototyping']
  }
];

export const CLIENTS: ClientItem[] = [
  { name: 'INVOICE2GO', industry: 'Fintech Cloud', symbol: '▲' },
  { name: 'RATIONAL STUDIO', industry: 'Design Agency', symbol: '■' },
  { name: 'TRIBAL AUDIO', industry: 'Acoustic Labs', symbol: '◆' },
  { name: 'XPENG MOTORS', industry: 'Mobility & EV', symbol: '★' },
  { name: 'AMPLITUDE', industry: 'Product Analytics', symbol: '◎' },
  { name: 'MONO FORM', industry: 'Foundry & Tools', symbol: '●' },
  { name: 'VEROX FLOOR', industry: 'Spatial Architecture', symbol: '✦' },
  { name: 'CHRONO LABS', industry: 'Precision Instruments', symbol: '❖' }
];

export const ARTICLES: Article[] = [
  {
    id: 'article-1',
    category: 'PRODUCT DESIGN / ESSAY',
    date: 'SEPTEMBER 18, 2026',
    readTime: '6 min read',
    title: 'What I Learned from Conducting 50+ Design Sprints for High-Growth Engineering Teams',
    excerpt: 'Design systems thrive when they prioritize constraints over boundless liberty. How ruthlessly compact grids prevent architectural decay in enterprise web applications.',
    content: 'When working alongside fast-moving engineering teams, the traditional divide between design mockups and actual production code creates immense cognitive overhead. Over fifty iterative design sprints, we uncovered that establishing deterministic mathematical scales—both for typography and spatial rhythms—allows developers to construct pixel-perfect layouts autonomously without ongoing microscopic QA cycles.'
  },
  {
    id: 'article-2',
    category: 'TYPOGRAPHY / EXPERIMENT',
    date: 'AUGUST 04, 2026',
    readTime: '4 min read',
    title: 'The Resurgence of Brutalist Swiss Typography in Contemporary Digital Interfaces',
    excerpt: 'Examining why modern designers are abandoning soft pastel gradients in favor of high-contrast black letterforms and utilitarian 1px border lines.',
    content: 'For a decade, digital interface design was dominated by rounded pastel cards, floating dropshadows, and interchangeable sans-serifs. However, as the digital realm matures, users crave structural confidence and optical clarity. Modern brutalism is not about ugliness—it is about functional transparency, honoring the grid, and respecting the user’s cognitive bandwidth.'
  },
  {
    id: 'article-3',
    category: 'CREATIVE TECH / MOTION',
    date: 'JUNE 22, 2026',
    readTime: '8 min read',
    title: 'Orchestrating 60FPS Micro-Interactions Without Compromising Web Accessibility',
    excerpt: 'Tactile motion should never be a decorative afterthought. Implementing fluid kinetic curves while respecting system prefers-reduced-motion triggers.',
    content: 'Motion in UI design serves as spatial punctuation. When an element scales slightly upon pointer hover or an off-canvas drawer glides into position along an intentional easing curve, the interface mirrors physical mechanics. However, performance and accessibility must come first. We explore how to leverage hardware-accelerated CSS transforms and semantic ARIA states seamlessly.'
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-01',
    number: '01',
    role: 'Operations & Maintenance Intern',
    company: 'Assam State Transport Corporation',
    type: 'INTERNSHIP',
    location: 'Guwahati, Assam',
    period: '2020',
    current: false,
    description: 'Gained exposure to the functioning and maintenance of public transport systems. Learned about operations and mechanical systems in a real-world environment.',
    achievements: [
      'Gained exposure to the functioning and maintenance of public transport systems',
      'Learned about operations and mechanical systems in a real-world environment',
      'Observed depot operations, overhaul schedules, and fleet maintenance protocols'
    ],
    skills: ['Public Transport Systems', 'Operations', 'Maintenance Workflows', 'Mechanical Systems', 'Transit Logistics']
  },
  {
    id: 'exp-02',
    number: '02',
    role: 'Engineering & Maintenance Intern',
    company: 'Diesel Locomotive Shed',
    type: 'INTERNSHIP',
    location: 'Jorhat Town, Assam',
    period: '2019',
    current: false,
    description: 'Worked on locomotive systems and maintenance processes. Observed repair workflows and gained insight into large-scale mechanical systems.',
    achievements: [
      'Worked on locomotive systems and preventative maintenance processes',
      'Observed repair workflows and gained insight into large-scale mechanical systems',
      'Studied diesel engine subsystems, pneumatic braking, and mechanical overhaul routines'
    ],
    skills: ['Locomotive Systems', 'Maintenance Processes', 'Repair Workflows', 'Mechanical Systems', 'Industrial Diagnostics']
  }
];

