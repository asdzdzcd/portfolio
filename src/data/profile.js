// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: 'Amanpreet Singh Sardar',
  firstName: 'Amanpreet',
  title: 'Backend & Cloud Software Developer',
  location: 'Pune, India',
  timezone: 'Asia/Kolkata',
  email: 'amanpreetsinghsardar@gmail.com',
  github: 'https://github.com/asdzdzcd',
  linkedin: 'https://linkedin.com/in/amanpreet-singh-a6b8b433a',
  resume: '/Amanpreet_Singh_Sardar_CV.pdf',
  photo: '/amanpreet.jpg',
  roles: ['Cloud Engineer', 'Backend Developer', 'AWS Solutions Architect', 'API Designer'],
  tagline: 'I design REST APIs and serverless systems on AWS that are secure, tested and production-ready.',
  openTo: 'Open to Backend & Cloud roles',
}

export const snapshot = [
  { label: 'Role wanted', value: 'Backend / Cloud Developer', note: 'also DevOps, Full-stack' },
  { label: 'Experience', value: '2 internships', note: 'Cloud + Web, 2024–2025' },
  { label: 'Education', value: 'MCA (pursuing), B.Tech CS', note: 'Parul University' },
  { label: 'Certified', value: 'AWS Solutions Architect', note: '2026 · + Cloud Practitioner' },
]

export const about = {
  heading: 'Architecting reliable systems from API to cloud edge',
  paragraphs: [
    "I'm a Computer Science graduate (B.Tech) pursuing my Master of Computer Applications (MCA) at Parul University, based in Pune, India.",
    'I focus on clean RESTful APIs, serverless multi-service architectures on AWS, and automated scheduling engines, and I like turning loose requirements into working, tested software inside Agile teams.',
  ],
  json: {
    name: 'Amanpreet Singh Sardar',
    role: 'Backend & Cloud Software Developer',
    location: 'Pune, Maharashtra, India',
    stack: ['Node.js', 'FastAPI', 'Flask', 'AWS Serverless', 'SQL'],
    certifications: ['AWS Solutions Architect', 'AWS Cloud Practitioner'],
    currentlyStudying: 'MCA · Semester 3',
    openToWork: true,
  },
}

export const projects = [
  {
    id: 'smart-roster',
    fn: 'fn: smart-roster',
    name: 'Smart Roster Management System',
    short: 'Smart Roster System',
    kind: 'Personal Project',
    oneLine: 'Monthly rosters for 30 employees across 20 brands.',
    description:
      'A full-stack workforce roster system built with React, FastAPI and Google OR-Tools. It generates monthly rosters for 30 employees across 20 brands while enforcing leave, rest and coverage rules. A conflict engine flags coverage gaps and ranks eligible backups.',
    tags: ['React', 'FastAPI', 'Google OR-Tools', '31 Tests'],
    caseStudy: '/work/smart-roster',
    code: 'https://github.com/asdzdzcd',
  },
  {
    id: 'ai-chatbot',
    fn: 'fn: ai-chatbot',
    name: 'Cloud-Based AI Chatbot System',
    short: 'AI Chatbot System',
    kind: 'Academic Project',
    oneLine: 'AWS Lex & Lambda automated appointment workflow.',
    description:
      'A multi-service serverless system using AWS Lex, Lambda, Cognito and S3 for an AI-driven appointment workflow. Scheduling is automated through Lambda intent fulfillment, and the JavaScript frontend is hosted on Amazon S3.',
    tags: ['AWS Lex', 'Lambda', 'Cognito', 'Amazon S3'],
    code: 'https://github.com/asdzdzcd',
  },
  {
    id: 'bookit',
    fn: 'fn: bookit-app',
    name: 'BookIt – Doctor Appointment Platform',
    short: 'BookIt Platform',
    kind: 'Personal Project',
    oneLine: 'Doctor booking flow on React, Vite & AWS Amplify.',
    description:
      'A responsive appointment booking app built with React and Vite: client-side routing, form validation and multi-step flows. Deployed to AWS Amplify with a Git-based CI/CD workflow.',
    tags: ['React', 'Vite', 'AWS Amplify', 'CI/CD'],
    code: 'https://github.com/asdzdzcd',
  },
  {
    id: 'ecommerce',
    fn: 'fn: ecommerce-api',
    name: 'E-Commerce Website',
    short: 'E-Commerce App',
    kind: 'Academic Project',
    oneLine: 'Flask REST APIs & SQL Server checkout pipeline.',
    description:
      'A full-stack e-commerce application built with Flask, with authentication, product listings, cart and checkout workflows. SQL Server and RESTful APIs connect frontend actions to backend database operations.',
    tags: ['Flask', 'SQL Server', 'REST APIs', 'Auth'],
    code: 'https://github.com/asdzdzcd',
  },
  {
    id: 'vehicle-rental',
    fn: 'fn: vehicle-rental',
    name: 'Vehicle Rental Management System',
    short: 'Vehicle Rental',
    kind: 'Team Project (MCA)',
    oneLine: 'Real-time fleet booking & admin team project.',
    description:
      'A cloud-based vehicle rental platform with real-time booking and fleet administration workflows. I work across requirements, application development, data handling, testing and team coordination.',
    tags: ['Cloud', 'Team Project', 'Testing', 'In progress'],
    code: 'https://github.com/asdzdzcd',
  },
]

// Skill -> where it was used (ids from projects + experience)
export const skillGroups = [
  {
    group: 'Cloud / AWS',
    skills: ['AWS Lambda', 'AWS Lex', 'Cognito', 'Amazon S3', 'AWS Amplify', 'IAM & VPC', 'EC2', 'CI/CD'],
  },
  { group: 'Backend', skills: ['Node.js', 'FastAPI', 'Flask', 'REST APIs', 'Python', 'JavaScript'] },
  { group: 'Data · Frontend · Engineering', skills: ['MySQL', 'SQL Server', 'React & Vite', 'Tailwind CSS', 'Automated Testing', 'Agile', 'Git & GitHub'] },
]

export const proofItems = [
  { id: 'ai-chatbot', title: 'Cloud-Based AI Chatbot', sub: 'Academic project', skills: ['AWS Lambda', 'AWS Lex', 'Cognito', 'Amazon S3', 'JavaScript', 'Python'] },
  { id: 'eduversity', title: 'Edu-versity Internship', sub: 'Cloud Computing Intern', skills: ['AWS Lambda', 'AWS Lex', 'Cognito', 'IAM & VPC', 'EC2'] },
  { id: 'smart-roster', title: 'Smart Roster Management System', sub: 'Personal project', skills: ['FastAPI', 'Python', 'React & Vite', 'REST APIs', 'Automated Testing', 'Git & GitHub'] },
  { id: 'bookit', title: 'BookIt – Doctor Appointments', sub: 'Personal project', skills: ['React & Vite', 'AWS Amplify', 'CI/CD', 'JavaScript', 'Git & GitHub', 'Tailwind CSS'] },
  { id: 'ecommerce', title: 'E-Commerce Website', sub: 'Academic project', skills: ['Flask', 'SQL Server', 'REST APIs', 'Python'] },
  { id: 'cognifyz', title: 'Cognifyz Internship', sub: 'Web Development Intern', skills: ['Flask', 'REST APIs', 'MySQL', 'JavaScript', 'Python'] },
  { id: 'vehicle-rental', title: 'Vehicle Rental Platform', sub: 'MCA team project', skills: ['Agile', 'Automated Testing', 'Node.js', 'Git & GitHub'] },
]

export const journey = [
  {
    year: '2021',
    date: '2021',
    title: 'B.Tech in Computer Science starts',
    org: 'Parul University, Vadodara',
    text: 'Foundations in algorithms, DBMS, operating systems and software engineering.',
  },
  {
    year: '2024',
    date: 'Dec 2024 – Mar 2025',
    title: 'Cloud Computing Intern · Edu-versity',
    org: 'Bangalore, India',
    text: 'Built a serverless healthcare appointment chatbot with AWS Lex and Lambda; implemented Cognito auth and worked with IAM policies and VPC networking.',
  },
  {
    year: '2025',
    date: 'Jul 2025 – Aug 2025',
    title: 'Web Development Intern · Cognifyz Technologies',
    org: 'Nashik, India',
    text: 'Integrated frontend components with Flask REST APIs, wrote SQL queries and built responsive interfaces.',
  },
  {
    year: '2025',
    date: 'Sept 2025',
    title: 'AWS Certified Cloud Practitioner',
    org: 'AWS Training & Certification',
    text: 'Plus the Deloitte Technology Virtual Experience (Forage, Jul 2025).',
  },
  {
    year: '2026',
    date: 'Jul 2026',
    title: 'AWS Certified Solutions Architect',
    org: 'AWS Training & Certification',
    text: 'Designing secure, resilient and cost-aware architectures on AWS.',
  },
  {
    year: 'Now',
    date: 'Now · Active',
    title: 'MCA Semester 3 · Parul University',
    org: 'Online programme',
    text: 'Pursuing my Master of Computer Applications while building backend and AWS projects.',
  },
]

// Resume lines the "Query the API" console searches over.
export const corpus = [
  { source: 'Summary', text: 'Computer Science graduate (B.Tech) currently pursuing MCA, with internship and project experience building backend REST APIs, serverless multi-service systems, and authentication on AWS.' },
  { source: 'Summary', text: 'Hands-on with Python (Flask, FastAPI), JavaScript and Node.js, SQL databases, automated testing, and CI/CD deployments.' },
  { source: 'Summary', text: 'Used to working in Agile teams and turning requirements into working, tested software.' },
  { source: 'Cloud Computing Intern', text: 'Built a serverless healthcare appointment chatbot using AWS Lex and Lambda, covering conversational workflows and backend fulfillment.' },
  { source: 'Cloud Computing Intern', text: 'Implemented authentication with AWS Cognito and worked with IAM policies, VPC networking, and cloud security practices.' },
  { source: 'Web Development Intern', text: 'Integrated frontend components with Flask REST APIs, connecting user workflows to backend data.' },
  { source: 'Web Development Intern', text: 'Wrote SQL queries and managed database connections to serve dynamic content and support performance improvements.' },
  { source: 'Web Development Intern', text: 'Built responsive web interfaces using HTML, CSS, and JavaScript for mobile and desktop.' },
  { source: 'Smart Roster System', text: 'Built a full-stack workforce roster system using React, FastAPI, and Google OR-Tools that generates monthly rosters for 30 employees across 20 brands while enforcing leave, rest, and coverage rules.' },
  { source: 'Smart Roster System', text: 'Developed a conflict engine that flags coverage gaps and ranks eligible backups; covered with 31 automated tests.' },
  { source: 'Vehicle Rental System', text: 'Contributing to a cloud-based vehicle rental platform with real-time booking and fleet administration workflows, as part of an MCA team project.' },
  { source: 'Vehicle Rental System', text: 'Working across requirements, application development, data handling, testing, and team coordination to deliver an end-to-end solution.' },
  { source: 'Cloud-Based AI Chatbot', text: 'Designed a multi-service serverless system using AWS Lex, Lambda, Cognito, and S3 for an AI-driven appointment workflow.' },
  { source: 'Cloud-Based AI Chatbot', text: 'Implemented automated scheduling through Lambda intent fulfillment and hosted the JavaScript frontend on Amazon S3.' },
  { source: 'E-Commerce Website', text: 'Built a full-stack e-commerce application using Flask with authentication, product listings, cart, and checkout workflows.' },
  { source: 'E-Commerce Website', text: 'Integrated SQL Server and RESTful APIs to connect frontend actions with backend database operations.' },
  { source: 'BookIt Platform', text: 'Built a responsive appointment booking app using React and Vite with client-side routing, form validation, and multi-step flows; deployed to AWS Amplify with a Git-based CI/CD workflow.' },
  { source: 'Certifications', text: 'AWS Certified Solutions Architect (Jul 2026) and AWS Certified Cloud Practitioner (Sept 2025).' },
  { source: 'Certifications', text: 'Deloitte Technology Virtual Experience on Forage (Jul 2025).' },
  { source: 'Skills', text: 'Cloud and DevOps: AWS EC2, S3, Lambda, Lex, Cognito, Amplify, IAM, VPC, Git, GitHub, CI/CD.' },
  { source: 'Skills', text: 'Databases: MySQL, SQL Server, SQL queries and database integration.' },
  { source: 'Skills', text: 'Frontend: React, Vite, Tailwind CSS, Bootstrap and responsive web design.' },
  { source: 'Skills', text: 'Engineering: automated testing, debugging, Agile team collaboration, UML documentation.' },
  { source: 'Education', text: 'Master of Computer Applications (MCA, online) at Parul University, currently in Semester 3; B.Tech in Computer Science and Technology, Parul University, 2021 to 2025.' },
]

export const suggestedQuestions = [
  'Has he used AWS Lambda?',
  'Can he build REST APIs?',
  'Does he write tests?',
  'Has he deployed with CI/CD?',
  'Is he AWS certified?',
  'Does he know SQL?',
]
