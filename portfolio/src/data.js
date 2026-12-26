// Sagli mahiti ya file madhe badla
export const profile = {
  name: 'Dnyaneshwari Chavan',
  roles: ['Java Full Stack Developer','Frontend Developer', 'Backend Developer', 'Problem Solver'],
  intro: 'BCS graduate who enjoys turning ideas into responsive, user-friendly web applications.',
  about: 'I completed my Bachelor of Computer Science in 2026 and hold a Frontend Developer certification. I have built live projects covering responsive design, REST APIs and secure authentication, and I am looking for a developer role where I can learn, contribute and grow with a team.',
  email: 'dnyaneshwari5878@gmail.com',
  github: 'https://github.com/dnyaneshwari-chavan',
  linkedin: 'https://www.linkedin.com/in/dnyaneshwari-chavan',
  resume: './Dnyaneshwari_Chavan_Resume.pdf',
}

// Interview madhe explain karta yenar nahit te skills kadhun taka
export const skills = {
  'Java & Backend': ['Core Java', 'OOP', 'Collections', 'JDBC', 'Servlets', 'JSP', 'Spring Boot', 'Spring MVC', 'Spring Data JPA', 'Spring Security', 'Hibernate', 'Microservices', 'REST API', 'Node.js', 'Express.js'],
  Frontend: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap', 'Responsive Design'],
  Database: ['MySQL', 'SQL', 'PL/SQL'],
  Tools: ['Git', 'GitHub', 'IntelliJ IDEA', 'Eclipse', 'VS Code', 'Apache Tomcat'],
}

export const softSkills = ['Communication', 'Teamwork', 'Problem-Solving', 'Adaptability', 'Time Management', 'Leadership']
export const languages = ['Marathi', 'Hindi', 'English']

export const projects = [
  {
    title: 'SkillBridge', type: 'Full Stack',
    summary: 'A skill learning and career development platform.',
    points: ['Course catalogue with search by title, category or skill', 'Authentication with bcrypt and JWT, plus role-based admin endpoints', 'Dashboard with enrollment, lesson progress and a scored skill quiz'],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js', 'JWT', 'bcrypt'],
    link: 'https://skillbridge-kokq.onrender.com/',
  },
  {
    title: 'Telemed Aura', type: 'Full Stack',
    summary: 'A healthcare management dashboard for appointments, doctors and patients.',
    points: ['Clinic statistics, schedule, activity feed and care-team cards', 'Create, search, filter and update appointments', 'REST API with validation and booking conflict checks'],
    tech: ['React.js', 'Node.js', 'Express.js', 'REST API'],
    link: 'https://telemed-aura.onrender.com/',
  },
  {
    title: 'Café Aura', type: 'Frontend',
    summary: 'A responsive website for a premium coffee experience.',
    points: ['Presents the brand, menu and business information clearly', 'Intuitive navigation and an inviting visual style', 'Works smoothly on desktop, tablet and mobile'],
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    link: 'https://dnyaneshwari-chavan.github.io/caffee_website/',
  },
]

export const timeline = [
  { when: '2023 – 2026', title: 'Bachelor of Computer Science (BCS)', place: 'SNBP College of ACS, Pimpri', note: 'CGPA: 7.83' },
  { when: 'Certification', title: 'Full Stack Developer', place: 'Fortune Cloud Technologies' },
  { when: '2020 – 2022', title: 'Higher Secondary (12th), Science', place: 'MIT College of ACS, Alandi', note: '' },
]
