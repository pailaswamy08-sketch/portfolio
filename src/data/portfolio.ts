export interface PlaceholderLink {
  label: string;
  url: string;
  isPlaceholder: boolean;
  placeholderDisplay: string;
  editLocationHint: string;
}

export interface SkillItem {
  name: string;
  sublabel?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'code' | 'database' | 'cpu' | 'server' | 'wrench' | 'sparkles';
  accent: 'violet' | 'blue' | 'cyan' | 'indigo';
  items: SkillItem[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issuerLabel?: string;
  category: 'Cloud Computing' | 'Internship';
  issueDate?: string;
  skills: readonly string[];
  previewImage: string;
  pdfUrl: string;
  pdfFileName: string;
}

export interface ProjectItem {
  id: string;
  shortTitle: string;
  fullTitle: string;
  academicLabel: string;
  description: string;
  highlightsTitle: string;
  highlights: string[];
  role?: string;
  teamMembers?: string[];
  technologies: string[];
  technologiesPlaceholder?: string;
  image: string;
  imageAlt: string;
  liveDemo: PlaceholderLink;
  githubRepo: PlaceholderLink;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: 'Swamy Pyla',
    monogram: 'SP',
    heroHeading: "Hi, I'm Swamy Pyla",
    professionalTitle:
      'Computer Science Engineering Student | Aspiring Software Developer',
    heroIntroduction:
      "I'm a passionate Computer Science Engineering student at KL University with an interest in Python Development, Artificial Intelligence, Machine Learning, and Generative AI. I enjoy exploring new technologies, improving my programming skills, and building practical software applications.",
    animatedRoles: [
      'Python Developer',
      'Software Development Enthusiast',
      'Generative AI Learner',
      'Computer Science Student',
    ],
    academicStatus: 'Currently Pursuing – 3rd Year',
    professionalStatus: 'Fresher',
    careerGoal: 'Software Developer / Python Developer',
    specializationInterest:
      'Generative AI and Artificial Intelligence & Machine Learning',
    location: 'Andhra Pradesh, India',
    college: 'KL University, Andhra Pradesh, India',
    degree: 'B.Tech – Computer Science and Engineering',
    profileImage: {
      src: '/images/swamy-profile.webp',
      alt: 'Swamy Pyla — Software & Python Developer',
      isPlaceholder: false,
      editHint:
        'Replace /public/images/swamy-profile.webp or update personal.profileImage.src in src/data/portfolio.ts',
    },
  },

  socials: {
    github: {
      label: 'GitHub',
      url: 'https://github.com/pailaswamy08-sketch',
      isPlaceholder: false,
      placeholderDisplay: 'github.com/pailaswamy08-sketch',
      editLocationHint: 'socials.github in src/data/portfolio.ts',
    } satisfies PlaceholderLink,
    linkedin: {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/swamy-paila-38191a36a/',
      isPlaceholder: false,
      placeholderDisplay: 'linkedin.com/in/swamy-paila-38191a36a',
      editLocationHint: 'socials.linkedin.url in src/data/portfolio.ts',
    } satisfies PlaceholderLink,
    email: {
      label: 'Email',
      url: 'https://mail.google.com/',
      isPlaceholder: false,
      placeholderDisplay: 'pailaswamy08@gmail.com',
      editLocationHint: 'socials.email in src/data/portfolio.ts',
    } satisfies PlaceholderLink,
  },

  navItems: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'certifications', label: 'Certifications & Internships' },
    { id: 'projects', label: 'Projects' },
    { id: 'resume', label: 'Resume' },
    { id: 'contact', label: 'Contact' },
  ],

  about: {
    heading: 'About Me',
    paragraphs: [
      "I'm Swamy Pyla, currently pursuing my third year of B.Tech in Computer Science and Engineering at KL University. I am interested in software development and emerging technologies, especially Python programming, Artificial Intelligence, Machine Learning, and Generative AI.",
      'I enjoy learning programming concepts, exploring modern development tools, and working on academic projects that help me gain practical knowledge.',
      'My goal is to become a skilled Software Developer and build innovative technology solutions.',
    ],
    cards: [
      {
        title: 'Education',
        iconName: 'graduation' as const,
        bullets: [
          'B.Tech – Computer Science and Engineering',
          'KL University',
          '3rd Year Student',
          'Andhra Pradesh, India',
        ],
      },
      {
        title: 'Technical Skills',
        iconName: 'layers' as const,
        bullets: [
          'Python Programming',
          'FastAPI, Flask & Django',
          'SQL & DBMS',
          'Data Structures & Algorithms',
          'Backend Development',
          'AI & Machine Learning',
        ],
      },
      {
        title: 'Career Objective',
        iconName: 'target' as const,
        description:
          'Aspiring Software Developer with an interest in building scalable applications and intelligent solutions. Looking for opportunities to work on real-world projects.',
      },
      {
        title: 'Currently Exploring',
        iconName: 'rocket' as const,
        bullets: [
          'Generative AI',
          'Large Language Models (LLMs)',
          'AI Application Development',
          'Machine Learning',
          'Backend Architecture',
        ],
      },
    ],
  },

  skills: {
    heading: 'Technical Skills',
    subheading: 'Technologies and tools I use to build, learn, and explore.',
    categories: [
      {
        id: 'languages',
        title: 'Programming Languages',
        subtitle: 'Write clean and efficient code.',
        iconName: 'code',
        accent: 'violet',
        items: [
          { name: 'Python', sublabel: '(Intermediate)' },
          { name: 'C', sublabel: '(Intermediate)' },
        ],
      },
      {
        id: 'backend',
        title: 'Backend Development',
        subtitle: 'Build scalable web applications.',
        iconName: 'server',
        accent: 'blue',
        items: [
          { name: 'FastAPI' },
          { name: 'Django' },
          { name: 'Flask' },
        ],
      },
      {
        id: 'database',
        title: 'Database Technologies',
        subtitle: 'Manage and work with data.',
        iconName: 'database',
        accent: 'indigo',
        items: [
          { name: 'SQL', sublabel: '(Beginner)' },
          { name: 'MySQL' },
          { name: 'PostgreSQL' },
        ],
      },
      {
        id: 'fundamentals',
        title: 'Computer Science Fundamentals',
        subtitle: 'Strong foundation in core concepts.',
        iconName: 'cpu',
        accent: 'cyan',
        items: [
          { name: 'DSA' },
          { name: 'OOP' },
          { name: 'DBMS' },
          { name: 'Operating Systems' },
          { name: 'Computer Networks' },
        ],
      },
      {
        id: 'tools',
        title: 'Development Tools',
        subtitle: 'Tools for productive development.',
        iconName: 'wrench',
        accent: 'violet',
        items: [
          { name: 'Git' },
          { name: 'GitHub' },
          { name: 'VS Code' },
          { name: 'Google Colab' },
          { name: 'Swagger' },
          { name: 'Postman' },
          { name: 'Antigravity IDE' },
        ],
      },
      {
        id: 'interests',
        title: 'AI, ML & Generative AI',
        subtitle: 'Explore intelligent solutions.',
        iconName: 'sparkles',
        accent: 'blue',
        items: [
          { name: 'Generative AI' },
          { name: 'Machine Learning' },
          { name: 'NLP' },
          { name: 'LLMs' },
          { name: 'NumPy' },
          { name: 'Pandas' },
          { name: 'Prompt Engineering' },
        ],
      },
    ] satisfies SkillCategory[],
  },

  projects: {
    heading: 'My Projects',
    subheading:
      'Academic software engineering project built to apply microservices architecture, database concepts, and modern web engineering.',
    items: [
      {
        id: 'precisionauto-care',
        shortTitle: 'PrecisionAuto Care',
        fullTitle:
          'PrecisionAuto Care – Vehicle Service & Garage Management System',
        academicLabel: '100% Operational',
        description:
          'A microservices-based platform to manage vehicle service bookings, maintenance history, and dynamic invoices. It ensures collision-free bay allocation and real-time service tracking using Spring Boot and Eureka.',
        highlightsTitle: 'Key Features',
        highlights: [
          'Service Bookings',
          'Maintenance History',
          'Dynamic Invoices',
          'Bay Allocation',
          'Role-Based Access',
          'Admin Dashboard',
          'Collision-Free Slot Reservation',
          'Technician Workbench',
          'JWT-Based Authentication',
        ],
        role: 'Admin Portal Development',
        technologies: [
          'Java',
          'Spring Boot',
          'MySQL',
          'React',
          'Eureka',
          'Docker',
          'PostgreSQL',
        ],
        image: '/images/precisionauto-preview.svg',
        imageAlt:
          'PrecisionAuto Care Vehicle Service and Garage Management System architecture and admin portal preview',
        liveDemo: {
          label: 'Live Demo',
          url: 'https://precisionauto-care.vercel.app/',
          isPlaceholder: false,
          placeholderDisplay: 'https://precisionauto-care.vercel.app/',
          editLocationHint: 'projects.items[0].liveDemo in src/data/portfolio.ts',
        },
        githubRepo: {
          label: 'GitHub Repo',
          url: '',
          isPlaceholder: true,
          placeholderDisplay:
            'Add PrecisionAuto Care GitHub Repository URL (Editable Placeholder)',
          editLocationHint:
            'projects.items[0].githubRepo.url in src/data/portfolio.ts',
        },
      },
    ] satisfies ProjectItem[],
  },

  certifications: {
    heading: 'CERTIFICATIONS & ACHIEVEMENTS',
    subtitle:
      'Recognizing my continuous learning, technical certifications and professional internship experience.',
    stats: [
      { value: 2, label: 'Course Certifications' },
      { value: 1, label: 'Internship' },
      { value: 3, label: 'Total Certificates' },
    ],
    courseCategories: ['All', 'Cloud Computing'] as const,
    courses: [
      {
        id: 'aws-cloud-practitioner',
        title: 'AWS Certified Cloud Practitioner',
        issuer: 'Amazon Web Services (AWS)',
        issuerLabel: 'Issued by',
        category: 'Cloud Computing',
        issueDate: 'August 29, 2026',
        skills: [
          'Cloud Computing Fundamentals',
          'AWS Core Services',
          'Cloud Security',
          'AWS Pricing & Billing',
        ],
        previewImage: '/certificates/previews/aws-cloud-practitioner.png',
        pdfUrl: '/certificates/aws-cloud-practitioner.pdf',
        pdfFileName: 'aws-cloud-practitioner.pdf',
      },
      {
        id: 'aws-solutions-architect-associate',
        title: 'AWS Certified Solutions Architect – Associate',
        issuer: 'Amazon Web Services (AWS)',
        issuerLabel: 'Issued by',
        category: 'Cloud Computing',
        issueDate: 'September 4, 2026',
        skills: [
          'AWS Architecture',
          'EC2 & S3',
          'VPC & Networking',
          'High Availability',
          'Cloud Security',
        ],
        previewImage:
          '/certificates/previews/aws-solutions-architect-associate.png',
        pdfUrl: '/certificates/aws-solutions-architect-associate.pdf',
        pdfFileName: 'aws-solutions-architect-associate.pdf',
      },
    ] satisfies CertificateItem[],
    internship: {
      id: 'data-science-master-internship',
      title: 'Data Science Master Virtual Internship',
      issuer: 'SIEMENS',
      issuerLabel: 'Supported by',
      category: 'Internship',
      skills: ['Python Programming', 'Data Analysis', 'Data Cleaning'],
      previewImage: '/certificates/previews/data-science-master-internship.png',
      pdfUrl: '/certificates/data-science-master-internship.pdf',
      pdfFileName: 'data-science-master-internship.pdf',
    } satisfies CertificateItem,
  },

  resume: {
    heading: 'My Resume',
    description:
      'Explore my educational background, technical skills, academic projects, and career interests.',
    // Editable PDF link: replace public/resume/Swamy_Pyla_Resume.pdf or change this URL
    pdfUrl: '/resume/Swamy_Pyla_Resume.pdf',
    pdfFileName: 'Swamy_Pyla_Resume.pdf',
    editHint:
      'Replace public/resume/Swamy_Pyla_Resume.pdf or update resume.pdfUrl in src/data/portfolio.ts',
  },

  contact: {
    heading: "Let's Connect",
    description:
      "I'm always interested in learning, collaborating, and exploring new opportunities in software development.",
    // Optional: set a real Formspree / Web3Forms / backend endpoint URL here to enable live email sending
    formEndpoint: '',
  },
} as const;
