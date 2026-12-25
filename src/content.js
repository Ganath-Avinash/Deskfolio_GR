// Everything the notebook says lives here. Edit this file to change the words.
import profile from './assets/profile.jpg'

export const links = {
  github: 'https://github.com/Ganath-Avinash',
  linkedin: 'https://linkedin.com/in/ganath-avinash',
  email: 'ganathavinash.gr@gmail.com',
}

export const cover = { name: 'Ganath Avinash G R', lines: ['Pre-Final Year student', 'Software Engineer'] }

// Facts below come from the resume dated 13 December 2026.
export const about = {
  photo: profile,
  role: 'Pre-final year, computer science',
  text: [
    'I like taking a slow, manual job and turning it into software that people use every day.',
    'At the Airports Authority of India, my team replaced manual tracking with a web app that covers about 7,000 assets. For our placement team, I built the student dashboard that classes use now.',
    'I am most curious about AI that shows its sources. I helped build a quantum computing tutor that answers from real books, and I am now building a system that sorts support tickets.',
  ],
  facts: [
    ['Based in', 'Chennai, India'],
    ['Focus', 'Full-stack web, AI with RAG'],
    ['Also enjoy', 'Games and ESP32 projects'],
  ],
  now: 'Looking for an internship. I graduate in 2028.',
}

export const education = [
  { place: 'Amrita Vishwa Vidyapeetham, Chennai', what: 'B.Tech, Computer Science and Engineering', when: '2024 to 2028', mark: 'CGPA 8.98 out of 10' },
  { place: 'Prince Srivari Vidyalaya, Chennai', what: 'Class XII, CBSE', when: '2022 to 2024', mark: '91.4%' },
]
export const certificates = [
  ['SQL (Advanced)', 'HackerRank'],
  ['Front End Development', 'Meta, Coursera'],
  ['Version Control', 'Meta, Coursera'],
  ['RDBMS', 'Udemy'],
]

export const mainSkills = { text: 'Python, Java, JavaScript, React, SQL', icons: ['python', 'java', 'javascript', 'react'] }
// name, words, stickers (three or four, each used once)
export const skills = [
  ['Web', 'HTML, CSS, Tailwind CSS, Node.js, Express', ['html', 'css', 'tailwind', 'node']],
  ['AI', 'RAG, vector search, LangChain, FastAPI', ['rag', 'vector', 'langchain', 'fastapi']],
  ['Databases', 'MySQL, PostgreSQL, MongoDB, 3NF design', ['mysql', 'postgres', 'mongodb']],
  ['Data', 'Pandas, NumPy, Jupyter', ['pandas', 'numpy', 'jupyter']],
  ['Tools', 'Git, GitHub, Docker, AWS basics, Agile', ['git', 'github', 'docker', 'aws']],
  ['AI editors', 'Claude Code, Antigravity, Cursor', ['claude', 'antigravity', 'cursor']],
  ['Learning now', 'Go, Hibernate, Kubernetes', ['go', 'hibernate', 'kubernetes']],
]

const repo = (name) => `${links.github}/${name}`
// Each project: name, when, text, made with, links as [word, address], and secret if the code is private.
export const aiProjects = [
  {
    name: 'RAG Triage', when: 'In progress',
    text: 'Sorts and prioritises support tickets for three organisations. Every answer cites its source, and when it is unsure it hands the ticket to a person instead of guessing.',
    made: 'Python, FastAPI, LangChain, vector search',
    links: [['Code', repo('RAG-based-Triage-solution-software-for-support-tickets')]],
  },
  {
    name: 'Qrious', when: '2026',
    text: 'Teaches quantum computing through simulations you can run. Its assistant answers from three reference books, not from memory. Built in a team of four.',
    made: 'React, FastAPI, MongoDB, LangChain, Docker',
    links: [['Open', 'https://qrious-three.vercel.app/']], secret: true,
  },
  {
    name: 'PrepLens', when: '2026',
    text: 'Shows students what their code really does. Step through a program line by line, or watch an SQL query run clause by clause, with an AI helper to explain each step.',
    made: 'React, TypeScript',
    links: [['Open', 'https://prototype-preplens.vercel.app/'], ['Code', repo('PrepLens')]],
  },
]
export const webProjects = [
  {
    name: 'CIRA', when: '2026',
    text: 'Our placement team uses it to track student progress, run quizzes and share resources. I built the student dashboard, from the screens to the database.',
    made: 'MongoDB, team of six',
    links: [['Open', 'https://cira-rust-seven.vercel.app/']], secret: true,
  },
  {
    name: 'TrafficSense', when: '2026',
    text: 'Takes 16 years of transport data from 196 countries and forecasts how emissions would change if people travelled differently.',
    made: 'Haskell, Scotty, React, Tailwind CSS',
    links: [['Open', 'https://ganath-avinash.github.io/Traffic_Emission_Haskell/scotty-web/static/'], ['Code', repo('Traffic_Emission_Haskell')]],
  },
  {
    name: 'The Secret Santa', when: '2026',
    text: 'Runs a gift exchange for friends in different cities. It keeps the draw valid when some pairs are not allowed, and repairs it if someone drops out, without revealing who has whom.',
    made: 'JavaScript',
    links: [['Open', 'https://secretsantasorted.vercel.app/'], ['Code', repo('The_Secret_Santa')]],
  },
]
export const moreProjects = [
  {
    name: 'SentryX', when: 'In progress',
    text: 'Detects a two-wheeler crash and texts the rider’s location to their contacts. The rider can cancel a false alarm. A hackathon proof of concept.',
    made: 'ESP32, TinyML, GPS, GSM, React',
    links: [['Code', repo('SentryX_EMB_IITM')]],
  },
  {
    name: 'ESP32 gaming console', when: '2026',
    text: 'A handheld with four games, a 0.96 inch screen and one button that does everything.',
    made: 'C++, ESP32, OLED display',
    links: [['Code', repo('Retro_Games_Handled_ESP32')]],
  },
  {
    name: 'JavaScript games',
    text: 'A memory game and two takes on rock paper scissors, in plain JavaScript.',
    links: [['Play', 'https://ganath-avinash.github.io/Memory_Game/'], ['Code', links.github]],
  },
  {
    name: 'Earlier portfolios',
    text: 'The first was plain HTML. The second moved to Next.js, with 3D scenes and physics.',
    links: [['Version 1', 'https://ganathavinash.me/PortFolio_GR/'], ['Version 2', 'https://www.ganathavinash.site/']],
  },
]

export const experience = {
  role: 'Software developer intern',
  place: 'Airports Authority of India, Chennai',
  when: 'May to June 2026',
  text: 'My team of six replaced manual asset tracking with one web app for the airport’s IT equipment.',
  points: [
    'The system now tracks about 7,000 assets.',
    'Wrote the React frontend and a ten-table MySQL database with indexed search.',
    'Added sign-in, and search by asset, user or floor.',
    'Helped test and deploy it for intranet and online use.',
  ],
  made: 'React, TypeScript, Tailwind CSS, MySQL, JWT',
  code: repo('AAI_Software'),
}

// LeetCode updates itself (see useLeetCode.js). These are the last known numbers, shown if it can't be reached.
// history is [time in seconds, rating] after each rated contest.
export const leetcode = {
  easy: 173, medium: 104, hard: 11, top: 43, asOf: '25 December 2026', url: 'https://leetcode.com/u/Ganath/',
  history: [[1782613800, 1433], [1783175400, 1393], [1783823400, 1417], [1784385000, 1414], [1784428200, 1381], [1789871400, 1362], [1790433000, 1367], [1790476200, 1336], [1791685800, 1348], [1796481000, 1430], [1796524200, 1454], [1797129000, 1494], [1797690600, 1473], [1797733800, 1509]],
}
// These two have no public counter, so change them by hand.
export const otherSites = [
  { name: 'HackerRank', icon: 'hackerrank', solved: 35, url: 'https://hackerrank.com/profile/ganathavinash_gr' },
  { name: 'GeeksforGeeks', icon: 'geeksforgeeks', solved: 10, url: 'https://www.geeksforgeeks.org/profile/ganathav07am' },
]
export const icpc = { title: 'ICPC Regionals', text: 'Selected, in the top 300' }

export const testimonialsFrom = 'Assistant professors at Amrita'
export const testimonials = [
  { name: 'Dr. Guruprasad Gorthala', subject: 'Digital Electronics', quote: 'Ganath has shown a commendable understanding of Digital Electronics, effectively translating theoretical concepts into practical design tasks. His proactive learning attitude and problem-solving ability distinguish him as a promising engineering student. I strongly recommend him for roles in embedded systems and hardware design.' },
  { name: 'Dr. Muthuselvan K', subject: 'Linear Algebra', quote: 'Ganath has exhibited excellent proficiency in Linear Algebra, effectively connecting mathematical theory with practical applications in computing and engineering. His structured problem-solving approach makes him a capable learner. I confidently recommend him for roles in computational mathematics and AI.' },
  { name: 'Dr. Selvaraj Palanisamy', subject: 'Probability and Random Distribution', quote: 'Ganath has demonstrated a strong understanding of Probability and Random Distribution. His ability to analyze uncertain scenarios and apply probabilistic reasoning to data-driven problems is particularly impressive. I strongly recommend him for opportunities in data analytics, machine learning, and quantitative research.' },
  { name: 'Dr. Ajithkumar M', subject: 'Discrete Mathematics', quote: 'Ganath has demonstrated a keen understanding of Discrete Mathematics, possessing a natural aptitude for abstract thinking. He consistently breaks down complex problems into logical components. I strongly recommend him for opportunities in computer science, software development, and theoretical computing.' },
]
