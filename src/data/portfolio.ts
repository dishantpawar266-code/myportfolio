export interface SkillItem {
  name: string;
  category: 'Programming' | 'Database' | 'Web Development';
  focus: string;
  signalStrength: number; // Visual rhythm bar count (1-5) — not a fabricated % score
}

export interface ToolItem {
  name: string;
  role: string;
  group: 'Version Control' | 'IDE & Workspace' | 'AI & Models' | 'Backend & Data' | 'Deployment';
  accent: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  tags: string[];
  category: string;
  githubUrl?: string; // Only set when an actual verified repo URL is provided
  liveUrl?: string; // Only set when an actual verified demo URL is provided
  previewTheme: 'campus' | 'patient' | 'planmitra';
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  metricLabel?: string;
  metricValue?: number;
  metricSuffix?: string;
  highlight: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  engagementType: string;
  summary: string;
  responsibilities: string[];
}

export interface InterestItem {
  title: string;
  code: string;
  caption: string;
}

export const PROFILE = {
  fullName: 'Dishant H Pawar',
  displayName: 'DISHANT PAWAR',
  welcomeEyebrow: 'WELCOME TO MY DIGITAL SPACE',
  subtitle: 'AI & ML Student | Developer | Creative Problem Solver',
  aboutHeading: 'A LITTLE ABOUT ME',
  aboutParagraphs: [
    "I'm Dishant Pawar, a B.Tech student specializing in Artificial Intelligence and Machine Learning at RCPIT, Shirpur.",
    'I enjoy exploring emerging technologies, building practical applications, solving problems through code, and understanding how AI can solve real-world challenges.',
    "I'm continuously developing my skills in programming, software development, and AI/ML while turning ideas into working projects.",
  ],
  highlights: [
    { label: 'Program', value: 'B.Tech AIML | 2025–2029' },
    { label: 'Institution', value: 'RCPIT, Shirpur' },
    { label: 'Community Role', value: 'Technical Team Member – Data Polaris' },
  ],
  contact: {
    heading: "LET'S BUILD SOMETHING GREAT.",
    email: 'dishantpawar266@gmail.com',
    github: 'https://github.com/dishantpawar266-code',
    linkedin: 'https://www.linkedin.com/in/dishant-pawar-73055441b',
    phone: '7499991763',
    location: 'Shirpur, Maharashtra, India',
  },
} as const;

export const SKILLS: SkillItem[] = [
  {
    name: 'Python',
    category: 'Programming',
    focus: 'AI/ML workflows, scripting & Streamlit apps',
    signalStrength: 5,
  },
  {
    name: 'Java',
    category: 'Programming',
    focus: 'Object-oriented design & algorithmic logic',
    signalStrength: 4,
  },
  {
    name: 'C',
    category: 'Programming',
    focus: 'Foundational systems & memory concepts',
    signalStrength: 4,
  },
  {
    name: 'MySQL',
    category: 'Database',
    focus: 'Relational schema design & structured queries',
    signalStrength: 4,
  },
  {
    name: 'SQL',
    category: 'Database',
    focus: 'Data retrieval, joins & record management',
    signalStrength: 4,
  },
  {
    name: 'HTML',
    category: 'Web Development',
    focus: 'Semantic document architecture',
    signalStrength: 5,
  },
  {
    name: 'CSS',
    category: 'Web Development',
    focus: 'Responsive layout & visual styling',
    signalStrength: 4,
  },
  {
    name: 'Streamlit',
    category: 'Web Development',
    focus: 'Interactive Python data & ML interfaces',
    signalStrength: 4,
  },
];

export const TOOLS_ECOSYSTEM: ToolItem[] = [
  { name: 'Git', role: 'Version tracking & branching', group: 'Version Control', accent: '#527BFF' },
  { name: 'GitHub', role: 'Code hosting & collaboration', group: 'Version Control', accent: '#F5F3EE' },
  { name: 'VS Code', role: 'Primary lightweight editor', group: 'IDE & Workspace', accent: '#527BFF' },
  { name: 'PyCharm', role: 'Python & ML development IDE', group: 'IDE & Workspace', accent: '#A1A1AA' },
  { name: 'Ollama', role: 'Local LLM experimentation', group: 'AI & Models', accent: '#527BFF' },
  { name: 'Hugging Face', role: 'Open models & AI ecosystem', group: 'AI & Models', accent: '#F5F3EE' },
  { name: 'Supabase', role: 'Postgres backend & auth', group: 'Backend & Data', accent: '#527BFF' },
  { name: 'Neon', role: 'Serverless PostgreSQL', group: 'Backend & Data', accent: '#A1A1AA' },
  { name: 'Render', role: 'Web service hosting', group: 'Deployment', accent: '#F5F3EE' },
  { name: 'Vercel', role: 'Frontend edge deployment', group: 'Deployment', accent: '#527BFF' },
  { name: 'Netlify', role: 'Static & web app delivery', group: 'Deployment', accent: '#A1A1AA' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'campus-connect',
    number: '01',
    title: 'CampusConnect',
    subtitle: 'Smart College Community Platform',
    category: 'Academic Platform',
    description:
      'Developed a college management and communication platform with separate dashboards for students, faculty, and clubs.',
    features: [
      'Notes Sharing',
      'Doubt Management',
      'Assignments',
      'Quizzes',
      'Notices',
      'Announcements',
      'Study Planning',
    ],
    tags: ['Role-Based Dashboards', 'Web Platform', 'SQL / Database', 'Collaboration'],
    liveUrl: 'https://newcampusconnect.vercel.app/',
    previewTheme: 'campus',
  },
  {
    id: 'patient-registration',
    number: '02',
    title: 'Patient Registration System',
    subtitle: 'Digital Healthcare Intake & Records',
    category: 'Data Management',
    description:
      'Created a digital patient registration platform to collect and manage patient information, reducing manual data entry and improving record management.',
    features: [
      'Structured Patient Intake',
      'Centralized Record Lookup',
      'Reduced Manual Data Entry',
      'Clean Data Validation',
    ],
    tags: ['Python', 'SQL / MySQL', 'Record Management', 'UI Workflow'],
    previewTheme: 'patient',
  },
  {
    id: 'plan-mitra',
    number: '03',
    title: 'PlanMitra',
    subtitle: 'Personal Planning & Productivity Platform',
    category: 'Productivity Tool',
    description:
      'Developed a productivity platform for managing daily tasks, schedules, and personal goals.',
    features: [
      'Daily Task Organization',
      'Schedule Structuring',
      'Personal Goal Tracking',
      'Focused Workflow Interface',
    ],
    tags: ['Web Development', 'HTML / CSS', 'Task Architecture', 'Productivity'],
    previewTheme: 'planmitra',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2025–2029',
    degree: 'B.Tech – Artificial Intelligence & Machine Learning',
    institution: 'R. C. Patel Institute of Technology (RCPIT), Shirpur',
    highlight: 'Currently pursuing undergraduate engineering in AI & ML while building practical software projects.',
  },
  {
    period: 'Higher Secondary (HSC)',
    degree: 'Class XII – Science',
    institution: 'Higher Secondary Certificate',
    metricLabel: 'Aggregate Score',
    metricValue: 84.83,
    metricSuffix: '%',
    highlight: 'Strong analytical foundation in mathematics, logic, and sciences.',
  },
  {
    period: 'Secondary (SSC)',
    degree: 'Class X – Secondary School Certificate',
    institution: 'Secondary School Certificate',
    metricLabel: 'Aggregate Score',
    metricValue: 95.6,
    metricSuffix: '%',
    highlight: 'Distinction academic record demonstrating consistent discipline.',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Technical Team Member',
    organization: 'Data Polaris',
    engagementType: 'Student Technical Team / Community Role',
    summary:
      'Active contributor within the Data Polaris technical community, focused on collaborative learning and peer knowledge exchange.',
    responsibilities: [
      'Contribute to technical team activities.',
      'Collaborate with team members.',
      'Participate in technical knowledge sharing.',
      'Explore technologies and improve problem-solving skills.',
    ],
  },
];

export const INTERESTS: InterestItem[] = [
  {
    title: 'Artificial Intelligence',
    code: '01 / AI',
    caption: 'Understanding intelligent systems and practical real-world applications.',
  },
  {
    title: 'Machine Learning',
    code: '02 / ML',
    caption: 'Learning data-driven modeling, patterns, and predictive reasoning.',
  },
  {
    title: 'Software Development',
    code: '03 / DEV',
    caption: 'Structuring maintainable applications from idea to working product.',
  },
  {
    title: 'Coding',
    code: '04 / CODE',
    caption: 'Writing clean, purposeful logic across Python, Java, C, and web stacks.',
  },
  {
    title: 'Problem Solving',
    code: '05 / LOGIC',
    caption: 'Breaking down complex challenges into clear, solvable steps.',
  },
  {
    title: 'Emerging Technologies',
    code: '06 / NEXT',
    caption: 'Exploring local LLMs, modern developer tooling, and cloud platforms.',
  },
  {
    title: 'Building Practical Projects',
    code: '07 / BUILD',
    caption: 'Shipping useful tools for students, healthcare intake, and daily planning.',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
] as const;
