import simplilearnAiImg from '../assets/certificates/simplilearn-ai.jpg';
import codechefDsaImg from '../assets/certificates/codechef-dsa.jpg';
import microsoftPowerBiImg from '../assets/certificates/microsoft-powerbi.jpg';
import skillcraftMlImg from '../assets/certificates/skillcraft-ml.jpg';

export type CertificationCategory =
  | 'AI & Machine Learning'
  | 'Data & Analytics'
  | 'Programming & CS';

export interface CertificationRecord {
  id: string;
  title: string;
  issuer: string;
  category: CertificationCategory;
  date: string;
  description: string;
  skills: string[];
  imageUrl: string;
  credentialId?: string;
  verificationUrl?: string;
  recipient?: string;
}

/**
 * Centralized Certifications Registry
 * Add, edit, or remove certification objects below without modifying UI components.
 */
export const CERTIFICATIONS: CertificationRecord[] = [
  {
    id: 'skillcraft-ml-internship',
    title: 'Machine Learning Internship',
    issuer: 'SkillCraft Technology',
    category: 'AI & Machine Learning',
    date: '02 Oct 2026',
    recipient: 'Dishant Pawar',
    credentialId: 'SCT/SEP26/0512',
    description:
      'Completed a 1-month Machine Learning internship (1st September 2026 – 30th September 2026) focused on applied ML workflows.',
    skills: ['Machine Learning', 'Applied ML', 'Model Workflows'],
    imageUrl: skillcraftMlImg,
  },
  {
    id: 'simplilearn-ai-beginners',
    title: 'Artificial Intelligence Beginners Guide',
    issuer: 'Simplilearn SkillUP',
    category: 'AI & Machine Learning',
    date: '28 Oct 2026',
    recipient: 'Dishant Hiralal Pawar',
    credentialId: '10959056',
    description:
      'Completed foundational coursework introducing core Artificial Intelligence concepts, reasoning systems, and real-world applications.',
    skills: ['Artificial Intelligence', 'AI Foundations', 'Problem Solving'],
    imageUrl: simplilearnAiImg,
  },
  {
    id: 'codechef-data-structures',
    title: 'Data Structures',
    issuer: 'CodeChef',
    category: 'Programming & CS',
    date: '11 Oct 2026',
    recipient: 'PAWAR DISHANT HIRALAL',
    credentialId: '7941633',
    verificationUrl: 'https://www.codechef.com/certificates/verify',
    description:
      'Completed all lessons and hands-on projects in Data Structures on CodeChef, strengthening algorithmic thinking and implementation.',
    skills: ['Data Structures', 'Algorithms', 'Problem Solving'],
    imageUrl: codechefDsaImg,
  },
  {
    id: 'microsoft-coursera-powerbi',
    title: 'Data Analysis and Visualization with Power BI',
    issuer: 'Microsoft (Coursera)',
    category: 'Data & Analytics',
    date: '02 Oct 2026',
    recipient: 'Dishant Hiralal Pawar',
    credentialId: 'IURI1EJUF1WT',
    verificationUrl: 'https://coursera.org/verify/IURI1EJUF1WT',
    description:
      'Authorized by Microsoft and offered through Coursera, covering structured data analysis, modeling, and interactive reporting in Power BI.',
    skills: ['Power BI', 'Data Analysis', 'Data Visualization'],
    imageUrl: microsoftPowerBiImg,
  },
];
