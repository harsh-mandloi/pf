export const PROFILE = {
  name: 'Harsh Mandloi',
  initials: 'HM',
  role: 'Full-Stack Web Developer & CS Undergraduate',
  tagline:
    'Building scalable Django & React web applications, RESTful APIs, and data-driven solutions.',
  location: 'Indore, MP, India',
  phone: '+91 9340512561',
  email: 'harshmandloi2004@gmail.com',
  linkedin: {
    label: 'linkedin.com/in/harsh-mandloi-87b84124b',
    url: 'https://www.linkedin.com/in/harsh-mandloi-87b84124b',
  },
  github: {
    label: 'github.com/harsh-mandloi',
    url: 'https://github.com/harsh-mandloi',
  },
  resumeUrl: './Harsh_Mandloi_Resume.pdf',
  availability: 'Open to Entry-Level SDE & Full-Stack Roles (2026 Grad)',
  summary:
    'Computer Science undergraduate (B.Tech, 2022–2026) with hands-on experience in full-stack web development, backend fundamentals, SQL databases, Python, and data analytics. Proficient in Python, C++, and C with a strong understanding of data structures, relational databases, and application logic.',
  languages: ['English', 'Hindi'],
  interests: ['Music', 'Swimming', 'Watching Movies'],
};

export const BENTO_STATS = [
  {
    id: 'degree',
    label: 'B.Tech CSE',
    value: '2022–2026',
    sub: 'Medicaps University • 7.35 CGPA',
    accent: 'cyan',
  },
  {
    id: 'intern',
    label: 'Infosys Intern',
    value: 'Full Stack',
    sub: 'Django REST & PostgreSQL',
    accent: 'violet',
  },
  {
    id: 'projects',
    label: 'Featured Builds',
    value: '3+ Apps',
    sub: 'AI, Vision & Rescue Systems',
    accent: 'emerald',
  },
  {
    id: 'certs',
    label: 'Certifications',
    value: '4 Verified',
    sub: 'Python, Security & Agile',
    accent: 'amber',
  },
];

export const TECH_CATEGORIES = [
  {
    id: 'all',
    label: 'All Stacks',
  },
  {
    id: 'languages',
    label: 'Languages',
  },
  {
    id: 'web',
    label: 'Web & Backend',
  },
  {
    id: 'databases',
    label: 'Databases',
  },
  {
    id: 'analytics',
    label: 'Data Analytics',
  },
  {
    id: 'tools',
    label: 'Tools & APIs',
  },
];

export const TECH_STACKS = [
  {
    id: 'python',
    name: 'Python',
    category: 'languages',
    level: 'Primary',
    summary: 'Backend services, REST APIs, scripting & data processing.',
    usedIn: ['Infosys Portal', 'Teaching Assistance'],
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'languages',
    level: 'Core',
    summary: 'Data structures, algorithms & competitive problem solving.',
    usedIn: ['DSA & Core CS'],
  },
  {
    id: 'c',
    name: 'C',
    category: 'languages',
    level: 'Core',
    summary: 'Systems fundamentals, memory & low-level programming logic.',
    usedIn: ['Core CS'],
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'languages',
    level: 'Primary',
    summary: 'Relational modeling, complex joins, aggregations & query tuning.',
    usedIn: ['Infosys Portal', 'Data Analytics'],
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'web',
    level: 'Primary',
    summary: 'Interactive single-page interfaces, modular state & responsive UIs.',
    usedIn: ['Deepfake Video Detector', 'Teaching Assistance'],
  },
  {
    id: 'django',
    name: 'Django & DRF',
    category: 'web',
    level: 'Primary',
    summary: 'Scalable MVC architecture, serializers, permissions & RESTful APIs.',
    usedIn: ['Infosys Portal'],
  },
  {
    id: 'jwt',
    name: 'JWT Auth',
    category: 'web',
    level: 'Applied',
    summary: 'Stateless token authentication, role access & session security.',
    usedIn: ['Infosys Portal'],
  },
  {
    id: 'javascript',
    name: 'HTML / CSS / JS',
    category: 'web',
    level: 'Primary',
    summary: 'Semantic markup, modern CSS layouts & ES6+ client logic.',
    usedIn: ['Infosys Portal', 'Web Projects'],
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'web',
    level: 'Applied',
    summary: 'Utility-first responsive styling and rapid UI prototyping.',
    usedIn: ['Deepfake Analysis'],
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'databases',
    level: 'Primary',
    summary: 'Production relational schema design, indexing & query optimization.',
    usedIn: ['Infosys Portal'],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'databases',
    level: 'Core',
    summary: 'Structured relational storage, normalization & transaction handling.',
    usedIn: ['Academic & Backend'],
  },
  {
    id: 'pandas-numpy',
    name: 'Pandas & NumPy',
    category: 'analytics',
    level: 'Applied',
    summary: 'Data cleaning, vectorized transformations & exploratory analysis.',
    usedIn: ['Data Analytics'],
  },
  {
    id: 'viz',
    name: 'Tableau & Matplotlib',
    category: 'analytics',
    level: 'Applied',
    summary: 'Interactive dashboards, trend plotting & visual storytelling.',
    usedIn: ['Data Visualization'],
  },
  {
    id: 'excel',
    name: 'Excel',
    category: 'analytics',
    level: 'Applied',
    summary: 'Pivot tables, data cleaning & structured reporting workflows.',
    usedIn: ['Data Analytics'],
  },
  {
    id: 'gemini',
    name: 'Google Gemini API',
    category: 'tools',
    level: 'Applied',
    summary: 'Automated content workflows, AI summarization & contextual chat.',
    usedIn: ['Infosys Portal', 'Teaching Assistance'],
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    category: 'tools',
    level: 'Primary',
    summary: 'Branching workflows, pull requests & team collaboration.',
    usedIn: ['All Projects'],
  },
  {
    id: 'postman',
    name: 'Postman & VS Code',
    category: 'tools',
    level: 'Primary',
    summary: 'API endpoint testing, debugging & full-stack dev environment.',
    usedIn: ['Infosys Portal', 'Teaching Assistance'],
  },
  {
    id: 'colab',
    name: 'Google Colab & Dotenv',
    category: 'tools',
    level: 'Applied',
    summary: 'Notebook experimentation & secure environment configuration.',
    usedIn: ['Infosys Portal', 'ML Experiments'],
  },
];

export const CORE_CONCEPTS = [
  'Data Structures',
  'Database Management',
  'Application Logic',
  'Software Engineering',
  'Agile Software Development',
  'RESTful API Design',
];

export const EXPERIENCE = [
  {
    id: 'infosys',
    role: 'Full Stack Web Developer Intern',
    company: 'Infosys Limited',
    location: 'India',
    period: 'Aug 2025 – Oct 2025',
    projectTitle: 'Pet Adoption and Rescue Management Portal',
    repoUrl: 'https://github.com/harsh-mandloi/Pet_rescue_portal-infosys',
    certificateUrl: './Infosys_Internship_Certificate.jpg',
    certificateDownloadName: 'Harsh_Mandloi_Infosys_Certificate.jpg',
    stack: [
      'Python',
      'Django',
      'Django REST Framework',
      'PostgreSQL',
      'JWT Authentication',
      'Google Gemini API',
      'Python-Dotenv',
      'HTML / CSS / JS',
    ],
    highlights: [
      'Designed and developed RESTful APIs using Python, Django, and Django REST Framework for pet data management and rescue tracking.',
      'Implemented JWT-based authentication to enforce secure access control and reliable session management.',
      'Configured and optimized PostgreSQL databases to support structured data storage and efficient querying.',
      'Automated email alerts and notification workflows to deliver timely rescue status updates.',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'teaching-assistance',
    title: 'Teaching Assistance',
    subtitle: 'AI-Powered Educational Web Application',
    category: 'Full-Stack & AI',
    badge: '~90% Faster Lesson Planning',
    period: 'Full-Stack Build',
    summary:
      'Dual-panel educational web platform combining automated AI lesson plan generation, real-time contextual student doubt resolution, and intelligent content summarization.',
    stack: ['React.js', 'Python', 'REST APIs', 'Google Gemini API', 'Full-Stack'],
    metrics: [
      { label: 'Time Saved', value: '~90%' },
      { label: 'Architecture', value: 'Dual-Panel' },
      { label: 'AI Mode', value: 'Real-Time Chat' },
    ],
    bullets: [
      'Built a full-stack AI-powered educational web application featuring a dual-panel dashboard with automated lesson plan generation and contextual AI support.',
      'Reduced manual lesson planning time by ~90% through automated AI-driven content generation.',
      'Implemented a real-time, context-aware chatbot to improve student engagement and interactive doubt resolution.',
      'Integrated AI-based content summarization to accelerate comprehension and improve overall learning efficiency.',
    ],
  },
  {
    id: 'deepfake-detector',
    title: 'Deepfake Video Detector',
    subtitle: 'Web-Based Image Processing System',
    category: 'React & Vision',
    badge: '2-Member Team Build',
    period: 'Frontend & Vision',
    repoUrl: 'https://github.com/harsh-mandloi/deepfake-analysis',
    summary:
      'Interactive React + Vite web application analyzing facial movements, lip-sync accuracy, blinking patterns, lighting consistency, and audio-visual alignment to flag manipulated videos.',
    stack: ['React.js', 'Tailwind CSS', 'Vite', 'JavaScript', 'Node.js'],
    metrics: [
      { label: 'Signals Analyzed', value: '5+ Vectors' },
      { label: 'Collaboration', value: '2-Member Team' },
      { label: 'Frontend', value: 'React.js' },
    ],
    bullets: [
      'Developed a web-based deepfake video detection system using image processing techniques to detect and flag manipulated video content.',
      'Designed and built a React.js and Tailwind CSS interface powered by Vite and paired with a Node/nodemon server workflow analyzing facial movements, lip-sync accuracy, blinking patterns, lighting inconsistencies, and audio-visual alignment.',
      'Collaborated within a 2-member development team to implement a multi-parameter visual analysis workflow distinguishing authentic from altered video content.',
    ],
  },
  {
    id: 'pet-adoption-portal',
    title: 'Pet Adoption & Rescue Portal',
    subtitle: 'Infosys Internship Capstone',
    category: 'Django & PostgreSQL',
    badge: 'Infosys Limited',
    period: 'Aug 2025 – Oct 2025',
    repoUrl: 'https://github.com/harsh-mandloi/Pet_rescue_portal-infosys',
    summary:
      'Production-oriented rescue tracking and pet adoption backend & portal engineered with Django REST Framework, JWT auth, PostgreSQL optimization, and automated alerts.',
    stack: ['Django', 'DRF', 'PostgreSQL', 'JWT', 'Google Gemini API', 'Python-Dotenv'],
    metrics: [
      { label: 'Auth', value: 'JWT Secured' },
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'Workflows', value: 'Auto Alerts' },
    ],
    bullets: [
      'Designed and developed RESTful APIs using Python, Django, and Django REST Framework for pet data management and rescue tracking.',
      'Implemented JWT-based authentication to enforce secure access control and reliable session management.',
      'Configured and optimized PostgreSQL databases to support structured data storage and efficient querying.',
      'Automated email alerts and notification workflows to deliver timely rescue status updates.',
    ],
  },
];

export const EDUCATION = [
  {
    id: 'btech',
    degree: 'Bachelor of Technology (B.Tech) in Computer Science',
    institution: 'Medicaps University',
    location: 'Indore, India',
    period: '2022 – 2026',
    score: 'CGPA: 7.35 / 10',
    status: 'Graduating 2026',
    coursework: [
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Software Engineering',
      'Computer Networks & Security',
      'Web Technologies',
    ],
  },
  {
    id: 'high-school',
    degree: 'Higher Secondary (12th Grade)',
    institution: 'Sanmati HS School',
    location: 'Indore, India',
    period: '2021 – 2022',
    score: 'Completed',
    status: 'Foundation',
    coursework: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science Fundamentals'],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Programming Fundamentals using Python – Part 1',
    area: 'Python & Logic',
  },
  {
    title: 'Programming Fundamentals using Python – Part 2',
    area: 'OOP & Structures',
  },
  {
    title: 'Introduction to Cybersecurity',
    area: 'Security Fundamentals',
  },
  {
    title: 'Software Engineering and Agile Software Development',
    area: 'SDLC & Agile',
  },
];
