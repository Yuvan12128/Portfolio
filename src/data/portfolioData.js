/**
 * Centralized portfolio data configuration.
 * Update personal details, social links, skills, experience, and project links here.
 */

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Project', href: '#project' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const personalInfo = {
  monogram: 'YS',
  name: 'YUVAN SHANKAR RAJA! ',
  role: 'Java Full Stack Developer',
  tagline: 'Building modern web applications with Java, React.js, Node.js and AI.',
  currentCompanyLine: 'Web Developer · Graquant Private Limited',
  copyrightYear: 2026,
};

export const trustStack = ['Java', 'React.js', 'Node.js', 'MySQL', 'Spring Boot'];

export const socialLinks = {
  github: {
    label: 'GitHub',
    url: 'https://github.com/Yuvan12128',
  },
  linkedin: {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/yuvan12128',
  },
  email: {
    label: 'Email Me',
    shortLabel: 'Email',
    address: 'yuvan.shankar@example.com',
  },
};

export const aboutData = {
  eyebrow: 'About',
  heading: 'About',
  description:
    'Web Developer at Graquant Private Limited, focused on building modern web applications and AI-integrated solutions. I enjoy solving real-world problems through clean, scalable and user-focused software.',
};

export const skillsData = {
  eyebrow: 'Skills',
  heading: 'Technical Skills',
  groups: [
    {
      id: 'frontend',
      title: 'Frontend',
      items: ['React.js', 'JavaScript', 'HTML', 'CSS'],
    },
    {
      id: 'backend',
      title: 'Backend',
      items: ['Java', 'Spring Boot', 'Node.js', 'REST APIs'],
    },
    {
      id: 'database',
      title: 'Database',
      items: ['MySQL','PostgreSQL','MongoDB'],
    },
    {
      id: 'tools',
      title: 'Tools',
      items: ['Git', 'GitHub', 'VS Code','Eclipse'],
    },
    {
      id: 'ai',
      title: 'AI',
      items: ['AI Integration', 'AI-powered Applications'],
    },
  ],
};

export const projectsData = [
  {
    slug: 'student-attendance-management-system',
    eyebrow: 'Featured Project',
    title: 'Student Attendance Management System',
    summary:
      'A web-based attendance management system designed to efficiently manage student attendance across students, staff and administrators.',
    techStack: ['Java', 'Spring Boot', 'React.js', 'MySQL'],
    problem:
      'Manually managing attendance across classes and departments can make tracking, updating and viewing attendance records difficult for staff, administrators and students.',
    solution:
      'The system provides a centralized web application for managing attendance and student information, enabling role-based workflows, period-wise attendance marking and automatic attendance percentage calculation.',
    keyFeatures: [
      {
        id: 'rbac',
        title: 'Role-Based Access',
        description: 'Different access for administrators, staff and students.',
      },
      {
        id: 'attendance-management',
        title: 'Attendance Management',
        description: 'Staff can mark attendance for students.',
      },
      {
        id: 'period-wise',
        title: 'Period-Wise Attendance',
        description: 'Attendance can be recorded for individual periods.',
      },
      {
        id: 'percentage',
        title: 'Attendance Percentage',
        description: 'The system calculates attendance percentages.',
      },
      {
        id: 'student-management',
        title: 'Student Management',
        description: 'Student information can be managed centrally.',
      },
      {
        id: 'dashboard',
        title: 'Dashboard',
        description: 'Provide a clear overview of attendance information.',
      },
    ],
    technologyGroups: [
      { id: 'frontend', category: 'Frontend', stack: 'React.js' },
      { id: 'backend', category: 'Backend', stack: 'Java · Spring Boot' },
      { id: 'database', category: 'Database', stack: 'MySQL' },
      { id: 'tools', category: 'Tools', stack: 'Git · GitHub' },
    ],
    architectureSteps: [
      { label: 'User', detail: 'Students, Staff & Administrators' },
      { label: 'React.js', detail: 'Frontend Interface' },
      { label: 'REST API', detail: 'HTTP Request / Response Layer' },
      { label: 'Spring Boot', detail: 'Java Backend Application' },
      { label: 'MySQL', detail: 'Relational Database' },
    ],
    screenshots: [
      {
        id: 'login',
        number: '01',
        title: 'Login',
        caption: 'Role-based authentication entry for administrators, staff and students.',
        imageUrl: '',
      },
      {
        id: 'dashboard',
        number: '02',
        title: 'Dashboard',
        caption: 'Centralized overview of attendance information and quick actions.',
        imageUrl: '',
      },
      {
        id: 'student-management',
        number: '03',
        title: 'Student Management',
        caption: 'Centralized directory for managing student information.',
        imageUrl: '',
      },
      {
        id: 'attendance-marking',
        number: '04',
        title: 'Attendance Marking',
        caption: 'Period-wise attendance marking interface for staff.',
        imageUrl: '',
      },
      {
        id: 'attendance-report',
        number: '05',
        title: 'Attendance Report',
        caption: 'Attendance records and calculated attendance percentages.',
        imageUrl: '',
      },
    ],
    whatIBuilt: [
      'Frontend development',
      'Backend development',
      'REST API integration',
      'Database integration',
      'Attendance management logic',
      'Role-based functionality',
    ],
    outcome:
      'Built to simplify attendance management through a centralized web application.',
    // Set liveUrl when deployed; leaves a clean fallback notice when empty.
    liveUrl: '',
    githubUrl: 'https://github.com/yuvanshankar/student-attendance-management-system',
  },
];

export const experienceData = {
  eyebrow: 'Experience',
  heading: 'Experience',
  items: [
    {
      company: 'Graquant Private Limited',
      role: 'Web Developer',
      period: '2026 — Present',
      description:
        'Working on web development and AI-integrated applications, contributing to modern and scalable software solutions.',
    },
  ],
};

export const githubCtaData = {
  eyebrow: 'GitHub',
  heading: 'Explore My Code',
  description: 'See my projects, experiments and development work.',
  buttonLabel: 'Visit GitHub',
};

export const contactData = {
  eyebrow: 'Contact',
  heading: "Let's build something meaningful.",
  description: 'Open to interesting projects, development opportunities and collaborations.',
};
