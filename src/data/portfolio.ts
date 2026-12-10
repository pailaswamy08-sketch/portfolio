export interface PlaceholderLink {
  label: string;
  url: string;
  isPlaceholder: boolean;
  placeholderDisplay: string;
  editLocationHint: string;
}

export interface SkillItem {
  name: string;
  status: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'code' | 'database' | 'cpu' | 'server' | 'wrench' | 'sparkles';
  accent: 'violet' | 'blue' | 'cyan' | 'indigo';
  items: SkillItem[];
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
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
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
    subheading:
      'Foundational computer science knowledge, backend development tools, and technologies I am actively building with and learning.',
    categories: [
      {
        id: 'languages',
        title: 'Programming Languages',
        subtitle: 'Primary language & problem solving',
        iconName: 'code',
        accent: 'violet',
        items: [
          { name: 'Python', status: 'Core Focus' },
        ],
      },
      {
        id: 'backend',
        title: 'Python Web & Backend',
        subtitle: 'Frameworks & API architecture',
        iconName: 'server',
        accent: 'blue',
        items: [
          { name: 'FastAPI', status: 'Learning' },
          { name: 'Flask', status: 'Learning' },
          { name: 'Django', status: 'Exploring' },
          { name: 'REST APIs', status: 'Academic Projects' },
        ],
      },
      {
        id: 'fundamentals',
        title: 'Computer Science Fundamentals',
        subtitle: 'Problem-solving & system concepts',
        iconName: 'cpu',
        accent: 'cyan',
        items: [
          { name: 'Data Structures and Algorithms', status: 'Core Study' },
          { name: 'Object-Oriented Programming', status: 'Core Focus' },
          { name: 'Microservices Architecture', status: 'Academic Projects' },
        ],
      },
      {
        id: 'database',
        title: 'Database',
        subtitle: 'Relational modeling & querying',
        iconName: 'database',
        accent: 'indigo',
        items: [
          { name: 'SQL', status: 'Academic Projects' },
          { name: 'DBMS', status: 'Core Study' },
        ],
      },
      {
        id: 'tools',
        title: 'Development Tools',
        subtitle: 'Notebooks, version control & docs',
        iconName: 'wrench',
        accent: 'violet',
        items: [
          { name: 'Git', status: 'Daily Workflow' },
          { name: 'GitHub', status: 'Daily Workflow' },
          { name: 'Jupyter Notebook', status: 'Python & AI' },
          { name: 'Swagger', status: 'API Docs' },
          { name: 'Overleaf', status: 'LaTeX Docs' },
        ],
      },
      {
        id: 'interests',
        title: 'Python AI, ML & GenAI',
        subtitle: 'Libraries & emerging AI areas',
        iconName: 'sparkles',
        accent: 'blue',
        items: [
          { name: 'NumPy', status: 'Learning' },
          { name: 'Pandas', status: 'Learning' },
          { name: 'Scikit-learn', status: 'Exploring' },
          { name: 'Artificial Intelligence', status: 'Exploring' },
          { name: 'Machine Learning', status: 'Exploring' },
          { name: 'Generative AI', status: 'Learning & Exploring' },
        ],
      },
    ] satisfies SkillCategory[],
  },

  projects: {
    heading: 'My Projects',
    subheading:
      'Academic software engineering projects built to apply backend architecture, database concepts, and collaborative development.',
    items: [
      {
        id: 'precisionauto-care',
        shortTitle: 'PrecisionAuto Care',
        fullTitle:
          'PRECISIONAUTO CARE – VEHICLE SERVICE AND GARAGE MANAGEMENT SYSTEM',
        academicLabel: 'Academic Project',
        description:
          'PrecisionAuto Care is an Automotive Fleet Maintenance and Service Operations Platform designed to simplify vehicle servicing and garage management. It helps customers book services, technicians manage repair operations, and administrators manage garage activities.',
        highlightsTitle: 'Key Features',
        highlights: [
          'Vehicle Service Booking',
          'Automated Service Bay Allocation',
          'Collision-Free Slot Reservation',
          'Vehicle Maintenance History',
          'Technician Workbench',
          'Admin Dashboard',
          'Dynamic Invoice Generation',
          'JWT-Based Authentication',
          'Microservices Architecture',
        ],
        role: 'Admin Portal Development',
        technologies: [
          'Java',
          'Spring Boot',
          'Microservices',
          'Eureka Server',
          'API Gateway',
          'JWT Authentication',
          'REST APIs',
          'SQL Databases',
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
          label: 'GitHub Repository',
          url: '',
          isPlaceholder: true,
          placeholderDisplay:
            'Add PrecisionAuto Care GitHub Repository URL (Editable Placeholder)',
          editLocationHint:
            'projects.items[0].githubRepo.url in src/data/portfolio.ts',
        },
      },
      {
        id: 'course-enrollment-platform',
        shortTitle: 'Course Enrollment Platform',
        fullTitle: 'COURSE ENROLLMENT AND SCHEDULING PLATFORM',
        academicLabel: 'Academic Project',
        description:
          'A centralized academic platform designed to simplify student course enrollment and academic scheduling. The system aims to help students manage course registrations and organize their academic schedules efficiently.',
        highlightsTitle: 'Key Objectives',
        highlights: [
          'Simplify course enrollment',
          'Organize academic schedules',
          'Manage student course registration',
          'Provide a centralized platform for course-related activities',
        ],
        teamMembers: ['Swamy Pyla', 'Pavan', 'Akshith'],
        technologies: [],
        technologiesPlaceholder:
          'Verified technologies placeholder — update in src/data/portfolio.ts once finalized',
        image: '/images/course-platform-preview.svg',
        imageAlt:
          'Course Enrollment and Scheduling Platform interface preview placeholder',
        liveDemo: {
          label: 'Live Demo',
          url: '',
          isPlaceholder: true,
          placeholderDisplay:
            'Add Course Platform Live Demo URL (Editable Placeholder)',
          editLocationHint:
            'projects.items[1].liveDemo.url in src/data/portfolio.ts',
        },
        githubRepo: {
          label: 'GitHub Repository',
          url: '',
          isPlaceholder: true,
          placeholderDisplay:
            'Add Course Platform GitHub Repository URL (Editable Placeholder)',
          editLocationHint:
            'projects.items[1].githubRepo.url in src/data/portfolio.ts',
        },
      },
    ] satisfies ProjectItem[],
  },

  education: {
    heading: 'Education',
    subheading: 'Academic foundation in Computer Science and Engineering.',
    entries: [
      {
        degree: 'B.Tech – Computer Science and Engineering',
        institution: 'KL University',
        location: 'Andhra Pradesh, India',
        status: 'Currently Pursuing – 3rd Year',
        timelineLabel: 'Year 1 → Year 3 (Present) → Graduation',
        focusAreas: [
          'Data Structures & Algorithms',
          'Object-Oriented Programming (Python)',
          'Database Management Systems (SQL)',
          'Backend APIs & Microservices',
          'Artificial Intelligence, Machine Learning & Generative AI',
        ],
      },
    ],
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
