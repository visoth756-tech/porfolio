export const profile = {
  name: 'Srun Bunvisoth',
  initials: 'SB',
  title: 'Full-Stack Developer',
  education: 'MIS Student',
  location: 'Cambodia',
  intro:
    'I build secure, reliable backend systems and the web applications around them, with a focus on RESTful APIs, databases, authentication, and authorization.',
  email: 'visoth756@gmail.com',
}

export const roles = ['Full-Stack Developer', 'API Builder', 'Problem Solver']

export const navLinks = [
  { id: 'about', label: 'About' },
  // { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'build', label: 'What I Build' },
  { id: 'learning', label: 'Learning' },
  { id: 'contact', label: 'Contact' },
]

export const sectionIds = ['home', ...navLinks.map((l) => l.id)]

export const socials = [
  {
    name: 'GitHub',
    icon: 'github',
    href: 'https://github.com/visoth756-tech',
    label: 'github.com/visoth756-tech',
  },
  {
    name: 'LinkedIn',
    icon: 'linkedin',
    href: 'https://linkedin.com/in/srun-bunvisoth-658431453',
    label: 'Srun Bunvisoth',
  },
  {
    name: 'Telegram',
    icon: 'telegram',
    href: 'https://t.me/bunvisothSrun',
    label: '@bunvisothSrun',
  },
  {
    name: 'Email',
    icon: 'mail',
    href: 'visoth756@gmail.com',
    label: 'visoth756@gmail.com',
  },
]

export const aboutParagraphs = [
  'I am a Management Information Systems (MIS) student from Cambodia with a strong interest in backend development. I enjoy building web applications and developing secure, reliable backend systems.',
  'I have experience with RESTful APIs, database management, authentication, authorization, and server-side development. I learn best through real-world projects, solving problems, and continuously improving my skills.',
  'I am always open to learning new technologies, collaborating with other developers, and taking on new challenges.',
]

export const aboutGoal =
  'My goal is to become a professional Backend Developer who can design and build secure, reliable, and scalable applications.'

export const aboutFacts = [
  { label: 'Focus', value: 'Backend Development' },
  { label: 'Studying', value: 'Management Information Systems' },
  { label: 'Based in', value: 'Cambodia' },
  { label: 'Learning', value: 'Java' },
]

export const techStack = [
  { group: 'Languages', items: ['JavaScript', 'Python', 'Java'] },
  { group: 'Frontend', items: ['HTML', 'CSS', 'React.js', 'Bootstrap', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Node.js', 'Express.js', 'Flask', 'Spring Boot'] },
  { group: 'Databases', items: ['MySQL', 'Oracle', 'MongoDB', 'SQLite'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Postman', 'Swagger'] },
]

// example
export const experiences = [
  {
    role: 'Backend Developer Intern',
    company: 'ITC Center',
    type: 'Internship',
    highlights: [
      'Maintained the school management system at ITC Center using Laravel.',
      'Helped improve the front-end of the Teacher Dashboard.',
      'Collaborated with the team to build together.',
    ],
    stack: ['Laravel', 'Backend', 'Frontend'],
  },
]


export const projects = [
  {
    icon: 'cart',
    title: 'E-commerce Thread Shop',
    description: 'An online clothing store with product management, shopping cart, user authentication, order, and payment processing using Bakong.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Python', 'Flask', 'MySQL',],
    liveUrl: 'https://srunbunvisoth.online',
  },
  {
    icon: 'boxes',
    title: 'Inventory Management System',
    description:
      'An inventory management application for managing products, tracking purchases and sales, and maintaining stock records.',
    stack: ['Java', 'Spring Boot', 'MySQL', 'WampServer'],
  },
  {
    icon: 'hotel',
    title: 'Hotel Management System',
    description:
      'A Java-based console application for managing hotel operations, with functionality tested through console interactions.',
    stack: ['Java'],
  },
  {
    icon: 'server',
    title: 'RESTful API Backend',
    description: 'A backend application providing CRUD operations, database integration, and structured API endpoints.',
    stack: ['Java', 'Spring Boot', 'MySQL'],
  },
  {
    icon: 'lock',
    title: 'Authentication API',
    description: 'A backend authentication system with user registration, login, JWT authentication, and role-based access control.',
    stack: ['Node.js', 'Express.js', 'MongoDB', 'JWT'],
  },
]

export const whatIBuild = [
  {
    icon: 'api',
    title: 'RESTful APIs',
    text: 'Structured API endpoints for frontend and client applications.',
  },
  {
    icon: 'lock',
    title: 'Authentication and Authorization',
    text: 'Login systems, JWT authentication, and role-based access control.',
  },
  {
    icon: 'cart',
    title: 'E-commerce Websites',
    text: 'Online stores with product catalogs, shopping carts, and order management.',
  },
  {
    icon: 'layout',
    title: 'Responsive Web Applications',
    text: 'User-friendly interfaces built with React and modern web technologies.',
  },
  {
    icon: 'database',
    title: 'Database Design and Integration',
    text: 'Database schemas, relationships, and queries using MySQL, Oracle, and MongoDB.',
  },
  {
    icon: 'upload',
    title: 'File Upload and Management',
    text: 'Image uploading, storage, and management using external services.',
  },
  {
    icon: 'plug',
    title: 'Third-Party API Integration',
    text: 'Connecting applications with external APIs and services.',
  },
  {
    icon: 'docs',
    title: 'API Documentation and Testing',
    text: 'Documenting and testing APIs using Swagger and Postman.',
  },
]

export const learning = [
  { title: 'Java', text: 'Building a solid foundation for backend work.' },
  {
    title: 'Backend architecture and best practices',
    text: 'Structuring services so they stay easy to grow.',
  },
  {
    title: 'Database design and optimization',
    text: 'Modeling data well and keeping queries fast.',
  },
  {
    title: 'Clean, maintainable, and secure code',
    text: 'Writing code that other developers can trust and extend.',
  },
]
