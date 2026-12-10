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
    stack: ['Node.js', 'FastAPI', 'Flask', 'AWS Serverless', 'PostgreSQL'],
    certifications: ['AWS Solutions Architect', 'AWS Cloud Practitioner'],
    currentlyStudying: 'MCA · Semester 3',
    openToWork: true,
  },
}

// Set `code` to the project's own repo. Leave it out when there is no public
// repo and the "View code" button is hidden. Optional: `video`, `live`, `caseStudy`.
export const projects = [
  {
    id: 'clusterradar',
    fn: 'fn: clusterradar',
    name: 'ClusterRadar – Insider Buying Radar',
    short: 'ClusterRadar',
    kind: 'Personal Project',
    oneLine: 'Flags company insiders buying their own stock together.',
    description:
      'Scans SEC EDGAR for Form 4 filings and flags clusters: several insiders of one company buying its stock on the open market within days of each other. A scheduled Lambda ingests filings into PostgreSQL, FastAPI serves a React dashboard behind Cognito sign-in, and SNS sends email alerts. The AWS setup is written as a SAM template, and CI runs 40+ backend tests on every push.',
    tags: ['FastAPI', 'PostgreSQL', 'React + TypeScript', 'AWS SAM', 'Lambda', 'Cognito', 'GitHub Actions'],
    code: 'https://github.com/asdzdzcd/clusterradar',
  },
  {
    id: 'smart-roster',
    fn: 'fn: smart-roster',
    name: 'Smart Roster Management System',
    short: 'Smart Roster',
    kind: 'Personal Project',
    oneLine: 'Monthly rosters for 30 employees across 20 brands.',
    description:
      'A roster tool for support teams that serve online brands. A Google OR-Tools solver builds the month, a separate rules engine checks it, and every coverage gap comes with ranked backups and a before/after preview. Publishing stays blocked until the gaps are fixed. The sample data covers 30 employees and 20 brands.',
    tags: ['FastAPI', 'Google OR-Tools', 'React + TypeScript', 'PostgreSQL', 'Docker', '31 Tests'],
    caseStudy: '/work/smart-roster',
    code: 'https://github.com/asdzdzcd/Roster-System',
    video: 'https://github.com/user-attachments/assets/d3914639-fc22-4dcf-a05c-8903d1b22f24',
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
  },
  {
    id: 'fleetflow',
    fn: 'fn: fleetflow',
    name: 'FleetFlow – Vehicle Rental System',
    short: 'FleetFlow',
    kind: 'Team Project (MCA) · In development',
    oneLine: 'Vehicle rental platform, now in development.',
    description:
      'A cloud-based vehicle rental platform planned around React, FastAPI, PostgreSQL and AWS, with bookings, fleet management and an admin dashboard. It is at an early stage: the architecture and the first database schema are in place, and the app is being built next.',
    tags: ['React', 'FastAPI', 'PostgreSQL', 'AWS', 'In development'],
    code: 'https://github.com/asdzdzcd/fleetflow-vehicle-rental-system',
  },
  {
    id: 'ecommerce',
    fn: 'fn: productify',
    name: 'Productify – E-Commerce Website',
    short: 'Productify',
    kind: 'Academic Project',
    oneLine: 'Flask & SQL Server shop with checkout and order admin.',
    description:
      'A clothing store built with Flask and SQL Server. Shoppers browse menswear and womenswear, check out and leave reviews. An admin page lists every order and updates its status.',
    tags: ['Flask', 'Python', 'SQL Server', 'HTML & CSS'],
  },
]

// Skill -> where it was used (ids from projects + experience)
export const skillGroups = [
  {
    group: 'Cloud / AWS',
    skills: ['AWS Lambda', 'AWS Lex', 'Cognito', 'Amazon S3', 'AWS Amplify', 'AWS SAM', 'EventBridge & SNS', 'IAM & VPC', 'EC2', 'CI/CD'],
  },
  { group: 'Backend', skills: ['FastAPI', 'Flask', 'REST APIs', 'Python', 'JavaScript', 'TypeScript'] },
  { group: 'Data · Frontend · Engineering', skills: ['PostgreSQL', 'MySQL', 'SQL Server', 'React & Vite', 'Tailwind CSS', 'Docker', 'Automated Testing', 'Agile', 'Git & GitHub'] },
]

export const proofItems = [
  { id: 'clusterradar', title: 'ClusterRadar', sub: 'Personal project', skills: ['AWS Lambda', 'Cognito', 'AWS SAM', 'EventBridge & SNS', 'IAM & VPC', 'FastAPI', 'REST APIs', 'Python', 'TypeScript', 'PostgreSQL', 'React & Vite', 'Tailwind CSS', 'Docker', 'CI/CD', 'Automated Testing', 'Git & GitHub'] },
  { id: 'ai-chatbot', title: 'Cloud-Based AI Chatbot', sub: 'Academic project', skills: ['AWS Lambda', 'AWS Lex', 'Cognito', 'Amazon S3', 'JavaScript', 'Python'] },
  { id: 'eduversity', title: 'Edu-versity Internship', sub: 'Cloud Computing Intern', skills: ['AWS Lambda', 'AWS Lex', 'Cognito', 'IAM & VPC', 'EC2'] },
  { id: 'smart-roster', title: 'Smart Roster Management System', sub: 'Personal project', skills: ['FastAPI', 'Python', 'TypeScript', 'React & Vite', 'Tailwind CSS', 'REST APIs', 'PostgreSQL', 'Docker', 'Automated Testing', 'Git & GitHub'] },
  { id: 'bookit', title: 'BookIt – Doctor Appointments', sub: 'Personal project', skills: ['React & Vite', 'AWS Amplify', 'CI/CD', 'JavaScript', 'Git & GitHub', 'Tailwind CSS'] },
  { id: 'ecommerce', title: 'Productify E-Commerce', sub: 'Academic project', skills: ['Flask', 'SQL Server', 'Python'] },
  { id: 'cognifyz', title: 'Cognifyz Internship', sub: 'Web Development Intern', skills: ['Flask', 'REST APIs', 'MySQL', 'JavaScript', 'Python'] },
  { id: 'fleetflow', title: 'FleetFlow Vehicle Rental', sub: 'MCA team project, in development', skills: ['PostgreSQL', 'Agile', 'Git & GitHub'] },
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
    year: '2026',
    date: 'Nov – Dec 2026',
    title: 'Smart Roster and ClusterRadar',
    org: 'Personal projects',
    text: 'Published two full-stack FastAPI and React projects on GitHub: a constraint-solver roster tool and an SEC filings radar designed for AWS.',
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
  { source: 'ClusterRadar', text: 'Built a radar that scans SEC EDGAR Form 4 filings and flags clusters of company insiders buying on the open market, using Python, FastAPI, PostgreSQL and a React and TypeScript dashboard.' },
  { source: 'ClusterRadar', text: 'Defined the AWS infrastructure as code with a SAM template: Lambda, HTTP API, EventBridge schedule, RDS PostgreSQL, Cognito sign-in, and SNS email alerts.' },
  { source: 'ClusterRadar', text: 'Set up CI with GitHub Actions running linting, type checks, and 40+ automated backend tests covering filing parsing, cluster detection, and authentication.' },
  { source: 'Summary', text: 'Computer Science graduate (B.Tech) currently pursuing MCA, with internship and project experience building backend REST APIs, serverless multi-service systems, and authentication on AWS.' },
  { source: 'Summary', text: 'Hands-on with Python (Flask, FastAPI), JavaScript and Node.js, SQL databases, automated testing, and CI/CD deployments.' },
  { source: 'Summary', text: 'Used to working in Agile teams and turning requirements into working, tested software.' },
  { source: 'Cloud Computing Intern', text: 'Built a serverless healthcare appointment chatbot using AWS Lex and Lambda, covering conversational workflows and backend fulfillment.' },
  { source: 'Cloud Computing Intern', text: 'Implemented authentication with AWS Cognito and worked with IAM policies, VPC networking, and cloud security practices.' },
  { source: 'Web Development Intern', text: 'Integrated frontend components with Flask REST APIs, connecting user workflows to backend data.' },
  { source: 'Web Development Intern', text: 'Wrote SQL queries and managed database connections to serve dynamic content and support performance improvements.' },
  { source: 'Web Development Intern', text: 'Built responsive web interfaces using HTML, CSS, and JavaScript for mobile and desktop.' },
  { source: 'Smart Roster System', text: 'Built a full-stack workforce roster system using React, TypeScript, FastAPI, and Google OR-Tools that generates monthly rosters for 30 employees across 20 brands while enforcing leave, rest, and coverage rules.' },
  { source: 'Smart Roster System', text: 'Developed a conflict engine that flags coverage gaps and ranks eligible backups; covered with 31 automated tests.' },
  { source: 'Smart Roster System', text: 'Packaged the FastAPI backend and React frontend into one Docker image that works with SQLite or PostgreSQL.' },
  { source: 'FleetFlow', text: 'Contributing to FleetFlow, a cloud-based vehicle rental platform planned with React, FastAPI, PostgreSQL and AWS, as part of an MCA team project. Now in development.' },
  { source: 'FleetFlow', text: 'Working across requirements, application development, data handling, testing, and team coordination.' },
  { source: 'Cloud-Based AI Chatbot', text: 'Designed a multi-service serverless system using AWS Lex, Lambda, Cognito, and S3 for an AI-driven appointment workflow.' },
  { source: 'Cloud-Based AI Chatbot', text: 'Implemented automated scheduling through Lambda intent fulfillment and hosted the JavaScript frontend on Amazon S3.' },
  { source: 'Productify E-Commerce', text: 'Built an e-commerce website using Python and Flask with product listings, checkout, customer reviews, and an order admin page.' },
  { source: 'Productify E-Commerce', text: 'Connected Flask to a SQL Server database to store products, orders, and reviews, and to update order status.' },
  { source: 'BookIt Platform', text: 'Built a responsive appointment booking app using React and Vite with client-side routing, form validation, and multi-step flows; deployed to AWS Amplify with a Git-based CI/CD workflow.' },
  { source: 'Certifications', text: 'AWS Certified Solutions Architect (Jul 2026) and AWS Certified Cloud Practitioner (Sept 2025).' },
  { source: 'Certifications', text: 'Deloitte Technology Virtual Experience on Forage (Jul 2025).' },
  { source: 'Skills', text: 'Cloud and DevOps: AWS EC2, S3, Lambda, Lex, Cognito, Amplify, IAM, VPC, Git, GitHub, CI/CD.' },
  { source: 'Skills', text: 'Databases: PostgreSQL, MySQL, SQL Server, SQL queries and database integration.' },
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
  'Does he know PostgreSQL?',
]
