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
      "I'm a passionate Computer Science Engineering student at KL University with an interest in Java Development, Artificial Intelligence, Machine Learning, and Generative AI. I enjoy exploring new technologies, improving my programming skills, and building practical software applications.",
    animatedRoles: [
      'Java Developer',
      'Software Development Enthusiast',
      'Generative AI Learner',
      'Computer Science Student',
    ],
    academicStatus: 'Currently Pursuing – 3rd Year',
    professionalStatus: 'Fresher',
    careerGoal: 'Software Developer / Java Developer',
    specializationInterest:
      'Generative AI and Artificial Intelligence & Machine Learning',
    location: 'Andhra Pradesh, India',
    college: 'KL University, Andhra Pradesh, India',
    degree: 'B.Tech – Computer Science and Engineering',
    profileImage: {
      src: '/images/profile-placeholder.svg',
      alt: 'Swamy Pyla — Editable Profile Photo Placeholder',
      isPlaceholder: true,
      editHint:
        'Replace /public/images/profile-placeholder.svg or update personal.profileImage.src in src/data/portfolio.ts',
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
      url: '',
      isPlaceholder: true,
      placeholderDisplay: 'linkedin.com/in/your-linkedin-profile (Placeholder)',
      editLocationHint: 'socials.linkedin.url in src/data/portfolio.ts',
    } satisfies PlaceholderLink,
    email: {
      label: 'Email',
      url: '',
      isPlaceholder: true,
      placeholderDisplay: 'your.email@example.com (Editable Placeholder)',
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
      "I'm Swamy Pyla, currently pursuing my third year of B.Tech in Computer Science and Engineering at KL University. I am interested in software development and emerging technologies, especially Java programming, Artificial Intelligence, Machine Learning, and Generative AI.",
      'I enjoy learning programming concepts, exploring modern development tools, and working on academic projects that help me gain practical knowledge.',
      'My goal is to become a skilled Software Developer and build innovative technology solutions.',
    ],
    cards: [
      {
        title: 'Education',
        description:
          '3rd Year B.Tech student in Computer Science and Engineering at KL University, Andhra Pradesh, India.',
        iconName: 'graduation' as const,
      },
      {
        title: 'Technical Interests',
        description:
          'Java programming, Spring Boot backend systems, Microservices, Artificial Intelligence, Machine Learning, and Generative AI.',
        iconName: 'layers' as const,
      },
      {
        title: 'Career Goals',
        description:
          'Seeking Fresher Software Developer and Java Developer opportunities to contribute to real-world engineering teams.',
        iconName: 'target' as const,
      },
      {
        title: 'Learning Journey',
        description:
          'Strengthening Data Structures, OOP, and database design while learning Python and exploring Generative AI workflows.',
        iconName: 'compass' as const,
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
        subtitle: 'Core & ongoing language practice',
        iconName: 'code',
        accent: 'violet',
        items: [
          { name: 'Java', status: 'Core Focus' },
          { name: 'Python', status: 'Learning' },
        ],
      },
      {
        id: 'backend',
        title: 'Backend Development',
        subtitle: 'Server-side & distributed systems',
        iconName: 'server',
        accent: 'blue',
        items: [
          { name: 'Spring Boot', status: 'Academic Projects' },
          { name: 'Microservices Architecture', status: 'Academic Projects' },
          { name: 'REST APIs', status: 'Academic Projects' },
        ],
      },
      {
        id: 'fundamentals',
        title: 'Computer Science Fundamentals',
        subtitle: 'Problem-solving & design core',
        iconName: 'cpu',
        accent: 'cyan',
        items: [
          { name: 'Data Structures and Algorithms', status: 'Core Study' },
          { name: 'Object-Oriented Programming', status: 'Core Focus' },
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
        subtitle: 'Version control, APIs & documentation',
        iconName: 'wrench',
        accent: 'violet',
        items: [
          { name: 'Git', status: 'Daily Workflow' },
          { name: 'GitHub', status: 'Daily Workflow' },
          { name: 'Swagger', status: 'API Docs' },
          { name: 'Overleaf', status: 'LaTeX Docs' },
        ],
      },
      {
        id: 'interests',
        title: 'Areas of Interest',
        subtitle: 'Emerging AI technologies',
        iconName: 'sparkles',
        accent: 'blue',
        items: [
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
          'Object-Oriented Programming (Java)',
          'Database Management Systems (SQL)',
          'Spring Boot & Microservices',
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
