/**
 * Verified information from the attached résumé (cv-boya-janaki-ramu.pdf).
 * Source of truth for the résumé PDF, education, skills, and certifications.
 * Only the PDF content is used; nothing is invented.
 */

export const RESUME = {
  /** Full name as on the PDF. */
  name: 'Boya Janaki Ramu',

  /** Contact block from the PDF header. */
  contact: {
    phone: '+91 9014188019',
    email: 'janakiramram73@gmail.com',
    linkedin: 'https://linkedin.com/in/boya-janakiramu-132514280',
    github: 'https://github.com/janaki2815',
    portfolio: 'https://jax-portfolio.vercel.app',
    city: 'Kurnool, Andhra Pradesh, India',
  },

  education: {
    degree: 'Bachelor of Technology (B.Tech)',
    specialization: 'Computer Science and Engineering (Data Science)',
    institution: 'Rajeev Gandhi Memorial College of Engineering and Technology (RGMCET)',
    city: 'Nandyal, Andhra Pradesh, India',
    years: '2022 – May 2026',
    cgpa: '8.0/10',
    /** CPGA detail line, ready for the About education list. */
    lines: [
      'Bachelor of Technology (B.Tech)',
      'Computer Science and Engineering (Data Science)',
      'Rajeev Gandhi Memorial College of Engineering and Technology (RGMCET)',
      'Nandyal, Andhra Pradesh, India',
      '2022 – May 2026',
      'CGPA: 8.0/10',
    ],
  },

  /**
   * Skills from the résumé, grouped exactly as the PDF lists them.
   * These replace the old Skills section on the About page.
   */
  skills: {
    Languages: ['Java', 'JavaScript', 'TypeScript', 'Python', 'SQL'],
    Frontend: ['React', 'HTML5', 'CSS3', 'Vite', 'Tailwind CSS'],
    'Backend and Databases': ['Flask', 'REST APIs', 'SQLite', 'MySQL', 'Supabase'],
    'Machine Learning and Tools': ['TensorFlow', 'EfficientNetB0', 'Prophet', 'XGBoost', 'Git', 'GitHub', 'Cursor', 'Google Colab'],
  },

  certifications: [
    {
      id: 'aws-clp',
      name: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services (AWS)',
    },
    {
      id: 'infosys-ml',
      name: 'Introduction to Machine Learning',
      issuer: 'Infosys Springboard',
    },
    {
      id: 'infosys-python',
      name: 'Python for Data Science',
      issuer: 'Infosys Springboard',
    },
  ],
};

export const SKILL_GROUPS = Object.entries(RESUME.skills).map(([group, items]) => ({
  group,
  items: [...items],
}));

export const CERTIFICATIONS = [...RESUME.certifications];

export const EDUCATION_LINES = [...RESUME.education.lines];
