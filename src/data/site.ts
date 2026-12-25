// Everything about Yasin lives here. The pages read from this file.

export const site = {
  name: 'Yasin Shaik',
  role: 'CSE (Data Science) student · Python developer',
  tagline: 'Computer Science Engineering Student | Python Developer | Aspiring Software Engineer',
  location: 'Andhra Pradesh, India',
  timezone: 'Asia/Kolkata',
  email: 'yasinshaiksk23@gmail.com',
  phone: '6304992445',
  available: true,
  intro: 'I build projects, explore emerging technologies, and turn ideas into practical software solutions.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/yasinsk23' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yasin-shaik-826383413/' },
  ],
  marquee: ['Python', 'Data Science', 'Open Source', 'Software Engineering', 'Machine Learning', 'DSA'],
}

export interface Project {
  slug: string
  title: string
  category: string
  status: string
  cover: string
  tint: string
  summary: string
  tech: string[]
  highlights: string[]
  link?: { label: string; href: string }
  body: string[]
  size: 'large' | 'small'
}

export const projects: Project[] = [
  {
    slug: 'freevault',
    title: 'FreeVault',
    category: 'Open-source discovery platform',
    status: 'Deployed',
    cover: '/images/freevault.jpg',
    tint: '#e2efe6',
    summary: 'A platform that helps people find genuinely free and open-source alternatives to expensive proprietary software.',
    tech: ['Web development', 'GitHub', 'Render', 'Tigris storage (planned)'],
    highlights: ['Discover free and open-source software', 'Website tools and desktop apps', 'Centralized software discovery', 'Hybrid distribution architecture', 'Automated update discovery (planned)'],
    link: { label: 'GitHub', href: 'https://github.com/yasinsk23' },
    body: [
      'FreeVault helps people find genuinely free and open-source alternatives to expensive proprietary software. Good tools exist, but they are hard to find if you do not already know GitHub.',
      'The platform brings discovery into one place. It covers website-based tools and downloadable desktop applications, and it plans a hybrid distribution architecture with Tigris storage. It also plans automated discovery of updates for existing applications.',
      'The goal is simple: make open-source applications accessible to people who are not familiar with GitHub.',
    ],
    size: 'large',
  },
  {
    slug: 'axiom',
    title: 'Axiom',
    category: 'Interactive learning platform',
    status: 'Concept / planned',
    cover: '/images/axiom.jpg',
    tint: '#e3e4f7',
    summary: 'An interactive theory of computation platform, inspired by Cisco Packet Tracer, where students build and simulate automata visually.',
    tech: ['Web technologies', 'JavaScript / TypeScript (to be finalized)'],
    highlights: ['Visual DFA and NFA construction', 'Interactive state transitions', 'String acceptance testing', 'Step-by-step execution view', 'Visual accept / reject proof', 'Educational interface'],
    body: [
      'Axiom is an interactive platform for learning the theory of computation. It is inspired by Cisco Packet Tracer: students build automata visually instead of only reading about them.',
      'Students construct DFA and NFA machines, run strings through them, and watch each state transition step by step. The platform shows a visual proof of whether a string is accepted or rejected.',
      'The concept is planned. The implementation stack will be finalized as the project develops.',
    ],
    size: 'small',
  },
  {
    slug: 'broken-wire-detector',
    title: 'Broken-Wire Detector',
    category: 'Embedded systems',
    status: 'Completed',
    cover: '/images/arduino.jpg',
    tint: '#eee6da',
    summary: 'An Arduino-based electrical monitor that detects broken-wire conditions and alerts the user with a buzzer and an SMS.',
    tech: ['Arduino Uno R3', 'ZMPT101B voltage sensor', 'SIM800L GSM module', 'Relay module', 'Buzzer', 'HLK-PM01 power module'],
    highlights: ['Electrical condition monitoring', 'Broken-wire detection logic', 'Audible alerts', 'SMS notifications'],
    body: [
      'The Arduino Broken-Wire Detector monitors an electrical line and detects broken-wire conditions. It is built on an Arduino Uno R3 with a ZMPT101B voltage sensor.',
      'When the logic detects a fault, the board sounds a buzzer and sends an SMS with the SIM800L GSM module. A relay module and an HLK-PM01 power module complete the circuit.',
      'The project is complete. It combines embedded programming with simple electronics.',
    ],
    size: 'small',
  },
]

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)

export const about = [
  "I'm Yasin Shaik, a Computer Science and Engineering student specializing in Data Science at ANITS.",
  "I'm passionate about software development, problem-solving, and building practical technology that solves real-world problems. I enjoy exploring Python, data structures and algorithms, open-source technologies, and modern web development.",
  "Rather than just learning concepts, I believe in applying them through hands-on projects. I'm particularly interested in developing useful software, exploring developer tools, and building innovative experiences using modern technologies.",
  "Currently, I'm strengthening my programming and problem-solving skills while working on projects that combine creativity, engineering, and technology.",
]

export const skills = [
  { title: 'Programming languages', items: ['Python', 'C', 'Java'] },
  { title: 'Web development', items: ['HTML', 'CSS'] },
  { title: 'CS fundamentals', items: ['Data Structures & Algorithms – basics', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'] },
  { title: 'Developer tools', items: ['VS Code', 'Git', 'GitHub', 'Thonny'] },
  { title: 'Areas of interest', items: ['Python Development', 'Data Science', 'Open Source', 'Software Engineering', 'Machine Learning'] },
]

export const education = [
  {
    qualification: 'B.Tech – Computer Science Engineering (Data Science)',
    institution: 'ANITS – Anil Neerukonda Institute of Technology and Sciences',
    result: '8.37 CGPA',
    detail: '2nd year · Expected graduation 2029',
  },
  {
    qualification: 'Intermediate',
    institution: 'Narayana Junior College',
    result: '95.4%',
    detail: '',
  },
  {
    qualification: 'SSC',
    institution: 'Teja High School',
    result: '97%',
    detail: '',
  },
]

export type CuratedApp = {
  slug: string
  name: string
  category: string
  description: string
  note: string
  tint: string
  tags: string[]
  license: string
  repo: string
  live?: string
}

// Open-source apps and experiments from GitHub, curated with links back to
// their original repositories and authors.
export const funApps: CuratedApp[] = [
  {
    slug: 'excalidraw',
    name: 'Excalidraw',
    category: 'Whiteboard',
    tint: '#e3e4f7',
    description: 'A hand-drawn-style virtual whiteboard for sketching diagrams, flows and wireframes right in the browser.',
    note: 'Great for mapping an idea or system architecture before turning it into code.',
    tags: ['Diagrams', 'Collaboration', 'Browser'],
    license: 'MIT',
    repo: 'excalidraw/excalidraw',
    live: 'https://excalidraw.com/',
  },
  {
    slug: 'piskel',
    name: 'Piskel',
    category: 'Pixel art',
    tint: '#eee6da',
    description: 'A simple web-based sprite editor for making pixel art and animated sprites.',
    note: 'A playful creative tool that runs fully in the browser - perfect for game art experiments.',
    tags: ['Sprites', 'Animation', 'Creative'],
    license: 'Apache-2.0',
    repo: 'piskelapp/piskel',
    live: 'https://www.piskelapp.com/',
  },
  {
    slug: '2048',
    name: '2048',
    category: 'Puzzle game',
    tint: '#e2efe6',
    description: 'The original sliding-tile puzzle: combine matching numbers and try to reach 2048.',
    note: 'A tiny, clean JavaScript game and a classic example of a simple idea done well.',
    tags: ['JavaScript', 'Game', 'Open source'],
    license: 'MIT',
    repo: 'gabrielecirulli/2048',
    live: 'https://play2048.co/',
  },
  {
    slug: 'evolution-of-trust',
    name: 'The Evolution of Trust',
    category: 'Interactive guide',
    tint: '#f1e4e1',
    description: "Nicky Case's playable explanation of the game theory behind trust and cooperation.",
    note: 'Makes game theory and decision-making interactive instead of just theoretical.',
    tags: ['Game theory', 'Interactive', 'Story'],
    license: 'CC0-1.0',
    repo: 'ncase/trust',
    live: 'https://ncase.me/trust/',
  },
]

export const experimentals: CuratedApp[] = [
  {
    slug: 'tensorflow-playground',
    name: 'TensorFlow Playground',
    category: 'Neural networks',
    tint: '#e3e4f7',
    description: 'A tiny neural network you can train in the browser by adjusting features, layers and learning settings.',
    note: 'A hands-on way to build intuition for machine learning without any local setup.',
    tags: ['Machine learning', 'Visualization', 'Browser'],
    license: 'Apache-2.0',
    repo: 'tensorflow/playground',
    live: 'https://playground.tensorflow.org/',
  },
  {
    slug: 'loopy',
    name: 'LOOPY',
    category: 'Systems thinking',
    tint: '#e2efe6',
    description: 'Draw a system of feedback loops and watch how the parts influence each other over time.',
    note: 'An experimental tool for modelling ideas - useful for thinking in systems instead of straight lines.',
    tags: ['Systems', 'Simulation', 'Creative'],
    license: 'CC0-1.0',
    repo: 'ncase/loopy',
    live: 'https://ncase.me/loopy/',
  },
  {
    slug: 'algorithm-visualizer',
    name: 'Algorithm Visualizer',
    category: 'Algorithms',
    tint: '#eee6da',
    description: 'An interactive platform for visualizing algorithms and data structures step by step from code.',
    note: 'Turns data structures and algorithms practice into something visual and explorable.',
    tags: ['DSA', 'Visualization', 'Learning'],
    license: 'MIT',
    repo: 'algorithm-visualizer/algorithm-visualizer',
    live: 'https://algorithm-visualizer.org/',
  },
  {
    slug: 'micrograd',
    name: 'micrograd',
    category: 'ML from scratch',
    tint: '#f1e4e1',
    description: "Andrej Karpathy's tiny scalar autograd engine and neural-network library with a PyTorch-like API.",
    note: 'A compact read-through experiment that shows how backpropagation actually works under the hood.',
    tags: ['Python', 'Autograd', 'Deep learning'],
    license: 'MIT',
    repo: 'karpathy/micrograd',
  },
]
