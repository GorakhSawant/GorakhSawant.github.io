// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Gorakh Sawant',
  role: 'SDET',
  company: 'Verantos',
  location: 'Pune, India',
  email: 'gorakh.r.sawant@gmail.com',
  github: 'https://github.com/GorakhSawant',
  linkedin: 'https://linkedin.com/in/gorakhsawant',
  summary:
    'SDET with 4 years of experience designing test automation frameworks, API and integration test suites, and cloud-native test infrastructure across healthcare, fintech and cybersecurity.',
  roles: [
    'test automation frameworks',
    'API and integration test suites',
    'CI/CD quality gates',
    'cloud-native test infrastructure',
  ],
}

export const stats = [
  { value: 4, suffix: ' yrs', label: 'in quality engineering' },
  { value: 70, suffix: '%', label: 'less manual testing' },
  { value: 50, suffix: '%', label: 'more early defects caught' },
  { text: 'AWS', label: 'Certified Solutions Architect' },
] as const

export const pipeline = [
  { name: 'Static checks', detail: 'Lint, types, contract schemas' },
  { name: 'API suite', detail: 'REST and data integrity, Pytest' },
  { name: 'UI regression', detail: 'Playwright, TypeScript' },
  { name: 'Mobile', detail: 'Appium and XCUITest on real devices' },
  { name: 'Integration', detail: 'Microservices on Kubernetes' },
  { name: 'Release gate', detail: 'Thresholds met, ship it' },
]

export const about = [
  'I’m an SDET at Verantos, where I architected the UI and API automation frameworks from scratch in Playwright and TypeScript, and test HIPAA-compliant microservices running on Kubernetes.',
  'Before that, at Indexnine Technologies, I built end-to-end frameworks with Robot Framework and Python for fintech and cybersecurity products, wired tests into Jenkins and Bitbucket pipelines, and mentored junior QA engineers. I started my career at Wipro, championing shift-left testing for enterprise clients.',
  'I hold an MCA from Sinhgad Institute of Management and am an AWS Certified Solutions Architect.',
]

export const focus = [
  {
    icon: 'code',
    title: 'Automation architecture',
    text: 'Frameworks built from scratch for UI, API and mobile, designed to be maintained by a whole team.',
  },
  {
    icon: 'plug',
    title: 'API and integration testing',
    text: 'REST API suites and system integration tests that protect data integrity across HIPAA-compliant microservices.',
  },
  {
    icon: 'cloud',
    title: 'CI/CD and cloud',
    text: 'Tests that run on every commit, on Kubernetes and AWS, with gates that block bad releases.',
  },
] as const

export const experience = [
  {
    period: 'Jan 2026 – Present',
    current: true,
    title: 'SDET',
    company: 'Verantos',
    domain: 'Healthcare and clinical data · Pune',
    points: [
      'Architected two production-grade automation frameworks (UI and API) from scratch using Playwright and TypeScript.',
      'Ran system integration testing on Kubernetes-deployed microservices using kubectl.',
      'Built REST API test suites ensuring data integrity across HIPAA-compliant microservices.',
    ],
    tech: ['Playwright', 'TypeScript', 'Python', 'Pytest', 'Kubernetes', 'AWS', 'Docker'],
  },
  {
    period: 'Dec 2023 – Jan 2026',
    title: 'SDET',
    company: 'Indexnine Technologies',
    domain: 'Fintech and cybersecurity · Pune',
    points: [
      'Designed end-to-end test automation frameworks with Robot Framework and Python, cutting manual testing effort by 70%.',
      'Developed test plans and methodologies that raised early defect detection by 50%.',
      'Orchestrated automated testing in CI/CD (Bitbucket and Jenkins), saving 15 minutes on every build validation.',
      'Mentored two junior QA engineers on automation best practices and code review standards.',
    ],
    tech: ['Robot Framework', 'Python', 'Jenkins', 'Bitbucket', 'Appium', 'Postman'],
  },
  {
    period: 'Dec 2022 – Dec 2023',
    title: 'Quality Engineer',
    company: 'Wipro Technologies',
    domain: 'Enterprise IT · Pune',
    points: [
      'Developed API and UI automation scripts with Robot Framework and Python for enterprise client applications.',
      'Championed shift-left testing practices, reducing post-release defect leakage.',
      'Ran cross-platform system and regression testing on Linux and Windows.',
    ],
    tech: ['Robot Framework', 'Python', 'Jira', 'Linux', 'Windows'],
  },
]

export const projects = [
  {
    kind: 'Mobile automation',
    title: 'iOS WhatsApp Automation',
    url: 'https://github.com/GorakhSawant/iosAutomation_whatsapp',
    command: 'pytest -m smoke --device iphone',
    output: ['test_send_message', 'test_open_chat', 'test_media_upload'],
    description: 'An iOS automation framework for real iPhone devices, built on Appium and XCUITest.',
    points: [
      'Page Object Model with reusable components',
      'Smoke, sanity and regression suites',
      'Allure reports and Jenkins integration',
    ],
    tech: ['Python', 'Pytest', 'Appium', 'XCUITest', 'Allure'],
  },
  {
    kind: 'Test platform',
    title: 'QA Automation Platform',
    url: 'https://github.com/GorakhSawant/qa-automation-platform',
    command: 'pytest tests/ --html=report.html',
    output: ['ui/', 'api/', 'integration/'],
    description:
      'A scalable platform demonstrating modern quality engineering across UI, API, integration and CI/CD testing.',
    points: [
      'Playwright and Pytest with Page Object Model',
      'API and integration test layers',
      'Growing into Docker, Kubernetes and AWS',
    ],
    tech: ['Python', 'Playwright', 'Pytest', 'GitHub Actions'],
  },
]

export const skills = [
  { icon: 'code', title: 'Languages', group: 'Core', items: ['Python', 'TypeScript', 'SQL', 'Bash'] },
  {
    icon: 'flask',
    title: 'Test frameworks',
    group: 'Testing',
    items: ['Playwright', 'Pytest', 'Robot Framework', 'Appium', 'XCUITest', 'Selenium'],
  },
  {
    icon: 'plug',
    title: 'API and integration',
    group: 'Testing',
    items: ['REST API testing', 'Postman', 'System integration testing', 'Regression testing', 'Shift-left testing'],
  },
  {
    icon: 'cloud',
    title: 'Cloud and infrastructure',
    group: 'Cloud',
    items: ['AWS', 'Kubernetes', 'Docker', 'EC2, S3, RDS', 'Linux'],
  },
  {
    icon: 'branch',
    title: 'CI/CD and tooling',
    group: 'Cloud',
    items: ['Jenkins', 'GitHub Actions', 'Bitbucket', 'Git', 'Postman', 'Jira'],
  },
  {
    icon: 'db',
    title: 'Data and quality',
    group: 'Core',
    items: ['PostgreSQL', 'MongoDB', 'HIPAA compliance testing', 'Test strategy', 'Test planning'],
  },
] as const

export const marquee = [
  'Playwright', 'Pytest', 'TypeScript', 'Python', 'AWS', 'Kubernetes', 'Docker',
  'Appium', 'XCUITest', 'Robot Framework', 'Jenkins', 'GitHub Actions', 'Postman', 'PostgreSQL',
]

export const certification = {
  name: 'AWS Certified Solutions Architect – Associate',
  issuer: 'Amazon Web Services',
  issued: 'Sep 2025',
  expires: 'Sep 2028',
}

export const education = [
  { period: '2022 – 2024', degree: 'Master of Computer Applications', school: 'Sinhgad Institute of Management, Pune', grade: '8.7 / 10' },
  { period: '2019 – 2022', degree: 'B.Sc. Computer Science', school: 'K.K. Wagh ACS & CS College, Nashik', grade: '9.11 / 10' },
]

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'credentials', label: 'Credentials' },
]
