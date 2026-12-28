// ===== EDIT YOUR PERSONAL DETAILS HERE =====
export const profile = {
  name: 'Asbin Poudel',
  role: 'Computer Engineer · Information Security Officer',
  location: 'Pokhara, Nepal',
  email: 'poudel.asbeen@gmail.com',
  github: 'https://github.com/poudelasbeen',
  linkedin: 'https://www.linkedin.com/in/poudelasbin',
  intro:
    'I work across information security, servers, databases and networks in the banking sector, helping organizations safeguard critical information assets and stay compliant. Based in Pokhara, Nepal.',
  about: [
    "I'm a Computer Engineer and Information Security Officer with hands-on experience in banking-sector IT operations: information security, cybersecurity, secure database management and risk management.",
    "My day-to-day covers implementing security controls, monitoring IT infrastructure, supporting regulatory compliance and protecting critical information assets. I'm committed to continuous professional development and to building secure, resilient technology operations.",
  ],
  interests: ['Data Science', 'Machine Learning', 'Cyber Security in Banking', 'Cloud Infrastructure'],
  stats: [
    { value: '3', label: 'Banking institutions' },
    { value: '4', label: 'Certifications' },
    { value: '3', label: 'Projects built' },
    { value: '2', label: 'Languages spoken' },
  ],
}

export const experience = [
  {
    date: 'June 2025 — Present',
    title: 'Information Security Officer (ISO) · Sr. Assistant, IT Department',
    org: 'NMB Laghubitta Bittiya Sanstha Ltd. · Pokhara, Kaski',
    points: [
      { label: 'Information security & compliance', text: 'oversee security practices, implement controls, monitor risks and ensure compliance with regulatory and organizational policies.' },
      { label: 'Server & infrastructure', text: 'manage Windows Server, Active Directory, permissions, updates, and Data Center (DC) and Disaster Recovery (DR) environments.' },
      { label: 'Database & reporting', text: 'administer SQL databases, protect data integrity and optimize queries for financial and operational reports.' },
      { label: 'Network engineering', text: 'maintain and troubleshoot secure network infrastructure across branches.' },
      { label: 'Web management', text: 'oversee website updates and maintenance for high availability.' },
      { label: 'Technical support', text: 'resolve complex hardware, software and system issues for staff.' },
    ],
  },
  {
    date: 'April 2024 — June 2025',
    title: 'Assistant, IT Department',
    org: 'Global IME Laghubitta Bittiya Sanstha Ltd. · Pokhara, Kaski',
    points: [
      { text: 'System administration and network engineering.' },
      { text: 'Managed databases, optimized performance and produced reports.' },
      { text: 'Managed and updated the website; installed hardware and software.' },
      { text: 'Troubleshot issues, applied fixes or escalated, and monitored hardware performance and security.' },
    ],
  },
  {
    date: 'January 2024 — April 2024',
    title: 'IT Support',
    org: 'NIC Asia Laghubitta Bittiya Sanstha Ltd. · Banepa, Bagmati',
    points: [
      { text: 'Supported IT operations and resolved user issues across branches.' },
      { text: 'Set up hardware and software, and monitored hardware operation and security.' },
      { text: 'Coordinated with vendors on software applications.' },
    ],
  },
]

export const skillGroups = [
  { title: 'Information Security', items: ['Security Management', 'Cybersecurity', 'Risk Assessment', 'Security Controls', 'Security Monitoring', 'IT Compliance', 'Policies & Procedures', 'Incident Management'] },
  { title: 'System & Infrastructure', items: ['Windows Server', 'Active Directory', 'DC & DR', 'VMware ESXi', 'Server Administration', 'Backup & Recovery'] },
  { title: 'Network & Security', items: ['Network Security', 'FortiGate Firewall', 'Firewall Management', 'VPN', 'TCP/IP', 'LAN/WAN', 'Network Monitoring', 'Endpoint Security'] },
  { title: 'Database & Data', items: ['MS SQL Server', 'Database Management', 'Database Security', 'Query Optimization', 'Data Integrity', 'Reporting & Analytics'] },
  { title: 'Development & Tools', items: ['JavaScript', 'ReactJS', 'Git', 'Web Technologies', 'Mobile App Development'] },
  {
    title: 'Core Coursework',
    items: ['Data Structures & Algorithms', 'Operating Systems', 'Artificial Intelligence', 'Advanced Web Development', 'Cloud Computing'],
    note: 'Languages: English (Professional), Nepali (Native)',
  },
]

export const education = [
  { title: 'Master of Arts in Economics', detail: 'Tribhuvan University · 2026 (Running)' },
  { title: 'Bachelors of Computer Engineering', detail: 'Pokhara University · 2018–2023' },
  { title: 'High School, Science Stream', detail: 'Amarsingh Higher Secondary School · 2016–2018' },
  { title: 'School Leaving Certificate', detail: 'L.Angel Secondary English School' },
]

export const certifications = [
  { title: 'SQL Server Setup and Cybersecurity', detail: 'Uranus Tech Nepal · 3 April 2026' },
  { title: 'Building Leaders for an Inclusive Digital Future', detail: 'Kathmandu Fintech · 25 March 2026' },
  { title: 'AWS Academy Graduate — Cloud Foundations', detail: 'AWS Academy · 21 August 2023' },
  { title: 'Flutter Mastery Course, Level One', detail: 'Digital Gurkha · 6 January 2022' },
]

// Point each "link" at the project's own GitHub repository.
export const projects = [
  {
    letter: 'M',
    title: 'Internal Marks Management System',
    description: "A college project for Pokhara University's internal marks. Students view their own marks, teachers add marks per subject, and an admin section lets the program head manage everything.",
    tags: ['React', 'PostgreSQL', 'HTML/CSS/JS'],
    link: 'https://github.com/poudelasbeen',
  },
  {
    letter: 'W',
    title: 'Weather App',
    description: 'An Android app that fetches a weather API and shows average temperature, humidity, wind speed, cloudiness and pressure.',
    tags: ['Android Studio', 'Java'],
    link: 'https://github.com/poudelasbeen',
  },
  {
    letter: 'S',
    title: 'Student Study System',
    description: 'A study platform where students build routines and to-do lists, keep notes, and access links to books and YouTube resources.',
    tags: ['Django', 'SQLite', 'HTML/CSS/JS'],
    link: 'https://github.com/poudelasbeen',
  },
]
