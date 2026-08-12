export const profile = {
  name: 'Emre Kocaoğlu',
  title: 'Software Developer & Technology Innovator',
  tagline: 'Building the future across space, healthcare, finance, and immersive technologies.',
  email: 'gameemre00@gmail.com',

  about: [
    'I am a long-term software developer and the founder of a successful game development company. I continuously enhance my software engineering skills and develop technology-driven innovations across multiple disciplines.',
    'My primary areas of interest include space exploration, physics, healthcare, finance, and economics, where I focus on creating innovative solutions and advancing research-driven projects.',
    'Over the past three years, I have developed and published numerous projects in virtual reality (VR), healthcare technologies, physics, and space exploration.',
    'In addition, I have established software ventures focused on finance and economics, particularly within the FinTech sector. I have contributed to research-driven projects and technology initiatives with leading international institutions, including the World Bank, the International Monetary Fund (IMF), and similar global organizations focused on sustainable finance, economic policy, and development.',
    'I continuously expand my expertise in emerging technologies, including artificial intelligence, machine learning, and robotics software development — emphasizing efficiency, cost optimization, and profitability through technological innovation.',
  ],

  interests: [
    { icon: '🚀', label: 'Space Exploration', color: '#7dd3fc' },
    { icon: '⚛️', label: 'Physics', color: '#a5b4fc' },
    { icon: '🏥', label: 'Healthcare Tech', color: '#6ee7b7' },
    { icon: '💹', label: 'Finance & Economics', color: '#fcd34d' },
    { icon: '🥽', label: 'VR / AR / XR', color: '#f472b6' },
    { icon: '🤖', label: 'AI & Machine Learning', color: '#c4b5fd' },
    { icon: '🔬', label: 'Semiconductor & Hardware', color: '#94a3b8' },
    { icon: '✈️', label: 'Aerospace', color: '#fb923c' },
  ],

  technicalSkills: [
    'Python',
    'React & JavaScript',
    'HTML & CSS',
    'R',
    'MATLAB',
    'SQL & MySQL',
    'MongoDB & SQLite',
    'C++',
    'Unity',
    'Cloud (GCP, Azure, AWS)',
    'AI, ML & VR',
  ],

  keySkills: [
    'Team Leadership',
    'Financial Management',
    'Research Skills',
    'Design-Driven Development',
    'Multidisciplinary Work',
    'Problem-Solving',
    'Staff Training & Coaching',
    'Future-Oriented Approach',
    'Self-Learning',
    'Adaptability',
  ],

  experience: [
    {
      company: 'Spicato Games',
      role: 'Software Developer — CEO',
      period: '2021 — Present',
      url: 'https://spiccatogames.onrender.com/',
      highlights: [
        'Leading a software company specializing in game mobilization, cloud, VR, and AR technologies.',
        'Developing software for advertising, CRM, and payment processing within the gaming industry.',
        'Building dynamic dialog systems, bots, and ecosystem technologies for sustainable game platforms.',
      ],
      tags: ['Gaming', 'VR/AR', 'Cloud', 'CRM'],
    },
    {
      company: 'Microsoft',
      role: 'Software Developer',
      period: 'Long-term Participation',
      location: 'Redmond, Washington, US',
      highlights: [
        'Contributing to enterprise-scale software engineering and cloud technologies.',
      ],
      tags: ['Enterprise', 'Cloud'],
    },
    {
      company: 'NASA Earth Science',
      role: 'Research & Development',
      period: 'Long-term Participation',
      location: 'Washington, DC, US',
      highlights: [
        'Developing technology-driven solutions in space exploration and earth science domains.',
      ],
      tags: ['Space', 'Research'],
    },
    {
      company: 'Caltech Alumni Association',
      role: 'Academic Collaboration',
      period: 'Long-term Participation',
      location: 'Pasadena, California, US',
      highlights: [
        'Engaging in interdisciplinary research and academic development initiatives.',
      ],
      tags: ['Research', 'Academia'],
    },
    {
      company: 'World Bank',
      role: 'Research & Project Development',
      period: 'Long-term Participation',
      location: 'Washington, DC, US',
      highlights: [
        'Contributing to technology-driven research and development projects in sustainable finance, economic development, and global policy.',
        'Designing software solutions and analytical frameworks for international development initiatives.',
      ],
      tags: ['Finance', 'Development', 'Research'],
    },
    {
      company: 'International Monetary Fund (IMF)',
      role: 'Economic Research & Technology Projects',
      period: 'Long-term Participation',
      location: 'Washington, DC, US',
      highlights: [
        'Developing research projects and technological tools supporting macroeconomic analysis and financial stability.',
        'Collaborating on interdisciplinary initiatives at the intersection of economics, data science, and software engineering.',
      ],
      tags: ['Economics', 'FinTech', 'Policy'],
    },
  ],

  education: {
    institution: 'Istanbul University',
    department: 'Department of Public Finance',
    gpa: '3.40',
    note: 'Attended courses and lectures at Caltech, Harvard, and MIT. Devoted significant effort to independent research across health sciences, physics, economics, and software development.',
  },

  affiliations: [
    { org: 'Microsoft', location: 'Redmond, WA', period: 'Long-term Participation' },
    { org: 'NASA Earth Science', location: 'Washington, DC', period: 'Long-term Participation' },
    { org: 'Caltech Alumni Association', location: 'Pasadena, CA', period: 'Long-term Participation' },
    { org: 'World Bank', location: 'Washington, DC', period: 'Long-term Participation' },
    { org: 'International Monetary Fund (IMF)', location: 'Washington, DC', period: 'Long-term Participation' },
  ],

  publications: {
    intro:
      'Selected research projects and academic articles will be published here as they become available — a living archive of ongoing work across software, science, and global finance.',
    projects: [
      {
        name: 'Spicato Games',
        description: 'Game software company focused on cloud, VR, AR, and ecosystem technologies.',
        url: 'https://spiccatogames.onrender.com/',
        tags: ['Gaming', 'VR', 'Cloud'],
        status: 'published' as const,
      },
    ],
    articles: [] as Array<{
      title: string;
      description: string;
      url?: string;
      tags: string[];
      status: 'published' | 'upcoming';
    }>,
  },

  stats: [
    { value: '3+', label: 'Years VR & Healthcare Projects' },
    { value: '5+', label: 'Industry Domains' },
    { value: '11+', label: 'Tech Stack' },
    { value: '∞', label: 'Continuous Learning' },
  ],
};
