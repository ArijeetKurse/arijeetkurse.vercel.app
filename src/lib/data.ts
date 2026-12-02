export const profile = {
  name: 'Arijeet Kurse',
  email: 'arijeetkurse@gmail.com',
  location: 'Pune, India',
  university: 'Vishwakarma University, Pune',
  roles: ['AI Security Researcher', 'Python Developer', 'Aspiring AI Governance Researcher'],
  tagline: 'I study how AI-enabled security systems should be designed, evaluated and governed.',
  chips: ['Currently building: PRiority AI', 'Learning Rust', 'Daily driver: Arch Linux'],
  socials: {
    github: 'https://github.com/ArijeetKurse',
    linkedin: 'https://www.linkedin.com/in/arijeet-kurse-59675b328/',
    x: 'https://x.com/AKurse0832',
    instagram: 'https://www.instagram.com/arijeet_kurse/',
  },
  resumePdf: '/Arijeet_Kurse_Resume.pdf',
  bio: "I'm a third-year B.Tech Computer Science student at Vishwakarma University, Pune, and first author of a research paper on phishing detection and Indian IP law. I build security tooling in Python, and I want to extend this work into AI governance research.",
  interests: [
    'AI security & misuse mitigation',
    'Evaluation & auditing of AI systems',
    'Technical governance',
    'AI regulation',
  ],
  stats: [
    { value: 14, suffix: '', label: 'Public GitHub repos' },
    { value: 1, suffix: '', label: 'Research paper (first author)' },
    { value: 12, suffix: '', label: 'Verified certifications' },
  ],
};

export const paper = {
  title:
    'AI-Based Phishing Website Detection System: Technical Foundations and Intellectual Property Protection in India',
  meta: ['6 pages · IEEE format', 'First author', 'Co-authors: Aman Sharma, Vaishanavi Baheti, Zainulabeddin Syed'],
  summary:
    'A conceptual study proposing the Evidence–Exposure–Intervention (EEI) framework. At each stage of a detection pipeline it asks: will the next signal change the decision? What privacy or network exposure does collecting it create? What harm could a false allow or false block cause?',
  pdf: '/Arijeet_Kurse_Phishing_Paper.pdf',
  stages: [
    {
      id: 'passive-url',
      name: 'Passive URL check',
      reason:
        'URL lexical features are observable without contacting the site, so a decision may already be possible.',
      control: 'No network exposure beyond the input the user already has. Record the decision and its evidence.',
    },
    {
      id: 'reputation',
      name: 'Reputation query',
      reason: 'Proceed only if URL-level signals were insufficient — the external query must change the decision.',
      control: 'Query share only what is necessary, prefer cached or privacy-preserving lookups, log the query purpose.',
    },
    {
      id: 'retrieval',
      name: 'Isolated retrieval',
      reason: 'Page content is fetched only when reputation is inconclusive and content signals would alter the outcome.',
      control: 'Retrieve in an isolated environment with timeouts and sandboxing; never expose user context to the fetched page.',
    },
    {
      id: 'model',
      name: 'Model / review',
      reason: 'Automated classification proceeds only when its confidence is sufficient to act on.',
      control: 'Low confidence or high-stakes cases route to an analyst; keep an audit trail of inputs and outcomes.',
    },
  ],
  actions: [
    { name: 'Allow', desc: 'No phishing signals; site proceeds as normal.' },
    { name: 'Warn', desc: 'Suspicious signals; user is warned before proceeding.' },
    { name: 'Analyst review', desc: 'Uncertain or high-impact case escalated to a human.' },
  ],
  keyPoints: [
    {
      title: 'Risk-adaptive workflow',
      desc: 'Evidence collection is gated: each stage must justify the added signal, exposure and latency before proceeding.',
    },
    {
      title: 'Evaluation beyond accuracy',
      desc: 'Time-separated and cross-source data splits, calibration and latency — not a single accuracy figure.',
    },
    {
      title: 'Analysis of Indian law',
      desc: 'Patents Act s.3(k) with the 2025 CRI Guidelines, copyright, trade marks, the DPDP Act 2023 and CERT-In obligations.',
    },
  ],
  honesty:
    'Conceptual study. No detector was implemented and no performance was measured.',
};

export type Project = {
  name: string;
  repoName: string;
  description: string;
  tech: string[];
  link: string;
  featured?: boolean;
  badge?: string;
  category: 'featured' | 'core' | 'more';
};

export const projects: Project[] = [
  {
    name: 'SecureFS',
    repoName: 'SecureFS',
    description:
      'Encrypted file vault and native Linux desktop app. AES-256-GCM authenticated encryption, PBKDF2-HMAC-SHA256 key derivation (600,000 rounds), path-traversal protection, atomic writes, 3-pass secure deletion, append-only audit log, and a pytest suite for tamper and bit-flip detection.',
    tech: ['Python', 'PySide6', 'cryptography', 'pytest'],
    link: 'https://github.com/ArijeetKurse/SecureFS',
    featured: true,
    badge: 'SIH 2026 / Academic project',
    category: 'featured',
  },
  {
    name: 'ORACLE',
    repoName: 'Oracle-',
    description:
      'Local-first Linux security monitor and investigation dashboard. Collects unprivileged psutil process snapshots, applies explainable local heuristics, stores events in SQLite, and supports optional AI-assisted case analysis.',
    tech: ['Python', 'psutil', 'SQLite', 'Linux'],
    link: 'https://github.com/ArijeetKurse/Oracle-',
    category: 'core',
  },
  {
    name: 'PRiority AI',
    repoName: 'PRiority-AI',
    description:
      'FastAPI and TypeScript MVP that ranks public GitHub pull requests for human review using deterministic triage signals and optional LLM + Graphify repository context—without auto-approving or merging.',
    tech: ['TypeScript', 'Python', 'FastAPI', 'React'],
    link: 'https://github.com/ArijeetKurse/PRiority-AI',
    category: 'core',
  },
  {
    name: 'RMSystem',
    repoName: 'RMSystem',
    description:
      'Desktop Restaurant POS & Inventory Management System with staff authentication, menu and stock management, live order processing, automated GST billing, and trending-item analytics.',
    tech: ['Python', 'Tkinter', 'MySQL'],
    link: 'https://github.com/ArijeetKurse/RMSystem',
    category: 'core',
  },
  {
    name: 'Recipe_Analyser',
    repoName: 'Recipe_Analyser',
    description:
      'Compiler front-end for a custom Recipe Specification Language (RSL) DSL, implementing lexical analysis (lexer.py) and syntax parsing (parser.py) with line and column error reporting.',
    tech: ['Python', 'Compiler Design', 'DSL'],
    link: 'https://github.com/ArijeetKurse/Recipe_Analyser',
    category: 'core',
  },
  {
    name: 'FictionForge',
    repoName: 'FictionForge',
    description:
      'AI-powered comic story generator desktop application built with CustomTkinter, LangChain, and Groq LLM inference.',
    tech: ['Python', 'CustomTkinter', 'LangChain'],
    link: 'https://github.com/ArijeetKurse/FictionForge',
    category: 'core',
  },
  {
    name: 'Graphics-Programs-',
    repoName: 'Graphics-Programs-',
    description: 'Collection of computer graphics algorithms and rendering programs implemented in C.',
    tech: ['C', 'Computer Graphics'],
    link: 'https://github.com/ArijeetKurse/Graphics-Programs-',
    category: 'core',
  },
  {
    name: 'bmw-cars-luxury',
    repoName: 'bmw-cars-luxury',
    description: 'TypeScript and Vite automotive showcase web application.',
    tech: ['TypeScript', 'React', 'Vite'],
    link: 'https://github.com/ArijeetKurse/bmw-cars-luxury',
    category: 'more',
  },
  {
    name: 'golden-shear',
    repoName: 'golden-shear',
    description: 'Full-stack salon showcase web application built with TypeScript, Vite, and Supabase.',
    tech: ['TypeScript', 'Vite', 'Supabase'],
    link: 'https://github.com/ArijeetKurse/golden-shear',
    category: 'more',
  },
  {
    name: 'big-boy-salon',
    repoName: 'big-boy-salon',
    description: 'Frontend web prototype and layout experiment.',
    tech: ['Web', 'Prototype'],
    link: 'https://github.com/ArijeetKurse/big-boy-salon',
    category: 'more',
  },
  {
    name: 'Gemini-Manipulator',
    repoName: 'Gemini-Manipulator',
    description: 'Experimental repository exploring Gemini AI interactions and workflows.',
    tech: ['AI', 'Experiments'],
    link: 'https://github.com/ArijeetKurse/Gemini-Manipulator',
    category: 'more',
  },
  {
    name: 'dotfiles',
    repoName: 'dotfiles',
    description: 'Personal Linux and Arch environment configuration files.',
    tech: ['Arch Linux', 'Shell'],
    link: 'https://github.com/ArijeetKurse/dotfiles',
    category: 'more',
  },
  {
    name: 'Some-of-my-wallpapers',
    repoName: 'Some-of-my-wallpapers',
    description: 'Curated desktop wallpaper collection for Linux setups.',
    tech: ['Assets'],
    link: 'https://github.com/ArijeetKurse/Some-of-my-wallpapers',
    category: 'more',
  },
  {
    name: 'ArijeetKurse',
    repoName: 'ArijeetKurse',
    description: 'GitHub profile README configuration and developer overview.',
    tech: ['Markdown', 'GitHub'],
    link: 'https://github.com/ArijeetKurse/ArijeetKurse',
    category: 'more',
  },
];

export const skillGroups = [
  {
    title: 'Research & analysis',
    skills: ['Literature review', 'Threat modelling', 'Evaluation design', 'Legal analysis', 'Technical writing'],
  },
  {
    title: 'Programming',
    skills: ['Python', 'TypeScript', 'JavaScript / React', 'C', 'C++', 'Java (fundamentals)', 'Rust (learning)'],
  },
  {
    title: 'AI, data & backend',
    skills: ['PyTorch', 'TensorFlow', 'FastAPI', 'LangChain', 'Data processing & visualisation', 'Power BI'],
  },
  {
    title: 'Security, databases & tools',
    skills: ['Applied cryptography', 'Audit logging', 'pytest', 'SQLite', 'MySQL', 'MongoDB', 'Redis', 'Git', 'Linux (Arch)', 'Neovim'],
  },
];

export type Certificate = {
  title: string;
  issuer?: string;
  date?: string;
  file: string;
  type: 'pdf' | 'image';
  featured?: boolean;
  tag?: string;
};

export const certificates: Certificate[] = [
  {
    title: 'Java Fundamentals',
    issuer: 'Oracle Academy',
    date: 'Mar 2026',
    file: '/oracle_java.pdf',
    type: 'pdf',
    featured: true,
    tag: 'Oracle Java',
  },
  {
    title: 'Power BI — For Business Applications (20-hr)',
    issuer: 'Microsoft Elevate & Philanthropies · FICE',
    date: 'Apr 2026',
    file: '/ArijeetKursePowerbi.pdf',
    type: 'pdf',
    featured: true,
    tag: 'Power BI',
  },
  {
    title: 'Gemini Certified Student (University)',
    issuer: 'Google for Education',
    date: 'Aug 2026',
    file: '/Gemini_Certificate_Student.pdf',
    type: 'pdf',
    featured: true,
    tag: 'Google Gemini',
  },
  {
    title: 'IBM Full Stack Software Developer (15-Course Professional Certificate)',
    issuer: 'IBM Skills Network · Coursera',
    date: 'Nov 2026',
    file: '/Coursera_IBM_Certificate.pdf',
    type: 'pdf',
    featured: true,
    tag: 'IBM Coursera',
  },
  {
    title: 'Certificate Program in React JS — Gold',
    issuer: 'NASSCOM FutureSkills Prime',
    date: 'Mar 2026',
    file: '/76_ArijeetKurse_reactjs.pdf',
    type: 'pdf',
    featured: false,
  },
  {
    title: 'Data Processing and Visualisation — Certificate of Completion',
    issuer: 'IT-ITeS SSC Nasscom',
    date: 'Mar 2026',
    file: '/76_ArijeetKurse_dataProcess.pdf',
    type: 'pdf',
    featured: false,
  },
  {
    title: 'Exploratory Data Analysis — Certificate of Completion',
    issuer: 'IT-ITeS SSC Nasscom',
    date: 'Aug 2026',
    file: '/76_ArijeetKurse_ExploratoryDataAnalysis.pdf',
    type: 'pdf',
    featured: false,
  },
  {
    title: 'Data Processing and Visualisation — Gold Assessment',
    issuer: 'NASSCOM FutureSkills Prime',
    date: 'Aug 2026',
    file: '/Arijeet_(test)_Data_Processing_and_Visualisation.pdf',
    type: 'pdf',
    featured: false,
  },
  {
    title: 'Exploratory Data Analysis — Gold Assessment',
    issuer: 'NASSCOM FutureSkills Prime',
    date: 'Aug 2026',
    file: '/Arijeet_(test)_Exploratory_Data_Analysis.pdf',
    type: 'pdf',
    featured: false,
  },
  {
    title: 'Software Engineering Essentials (Credly Credential)',
    issuer: 'IBM · Coursera',
    date: 'Sep 2026',
    file: '/IBMDesign20260920-21-y1jjgw.pdf',
    type: 'pdf',
    featured: false,
  },
  {
    title: 'Software Engineering Essentials — Digital Badge',
    issuer: 'IBM Developer Skills Network · Coursera',
    date: 'Sep 2026',
    file: '/software-engineering-essentials.png',
    type: 'image',
    featured: false,
  },
  {
    title: 'Energy Literacy Training (12 modules)',
    issuer: 'Energy Swaraj Foundation · Luminous',
    date: 'Mar 2026',
    file: '/energy-literacy-training-certificate.png',
    type: 'image',
    featured: false,
  },
];

export const faqs = [
  {
    question: 'Who is Arijeet Kurse?',
    answer:
      'Arijeet Kurse is an AI security researcher, Python developer, and third-year B.Tech Computer Science student at Vishwakarma University in Pune, India. His work focuses on AI security, system evaluation, Linux security tooling, and technical AI governance.',
  },
  {
    question: 'What research has Arijeet Kurse authored?',
    answer:
      'He is the first author of an IEEE-format conceptual paper titled "AI-Based Phishing Website Detection System: Technical Foundations and Intellectual Property Protection in India", proposing the gated Evidence–Exposure–Intervention (EEI) pipeline alongside an analysis of the Indian Patents Act s.3(k), DPDP Act 2023, and CERT-In obligations.',
  },
  {
    question: 'What are Arijeet Kurse’s flagship open-source projects on GitHub?',
    answer:
      'Across 14 public repositories on GitHub (github.com/ArijeetKurse), flagship engineering projects include SecureFS (AES-256-GCM encrypted file vault and PySide6 Linux GUI), ORACLE (local-first Linux process security monitor), PRiority AI (FastAPI + TypeScript pull-request triage tool), RMSystem, and Recipe_Analyser.',
  },
  {
    question: 'What certifications does Arijeet Kurse hold?',
    answer:
      'His four highlighted credentials are Oracle Academy Java Fundamentals, Microsoft Power BI for Business Applications, Google Gemini Certified Student, and the 15-course IBM Full Stack Software Developer Professional Certificate on Coursera, supported by eight additional credentials from NASSCOM FutureSkills Prime, IBM/Credly, and the Energy Swaraj Foundation.',
  },
  {
    question: 'How can I contact Arijeet Kurse for research or engineering collaborations?',
    answer:
      'You can reach Arijeet directly at arijeetkurse@gmail.com or connect via GitHub (github.com/ArijeetKurse), LinkedIn, and X (@AKurse0832).',
  },
];

export const navSections = [
  { id: 'about', label: 'About' },
  { id: 'research', label: 'Research' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];
