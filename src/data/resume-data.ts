export const personalInfo = {
  name: "Prashant Timmapur",
  title: "Software Engineer",
  tagline:
    "12+ years of experience building scalable software solutions across enterprise and product domains",
  summary:
    "Experienced software engineer based in Bengaluru with a strong foundation in full-stack development, cloud architecture, and distributed systems. Passionate about building performant, maintainable applications that solve real-world problems at scale.",
  aiSummary:
    "I'm the AI assistant embedded in Prashant Timmapur's portfolio. Prashant is a seasoned software engineer with 12+ years of experience in Bengaluru's tech ecosystem. I can answer questions about his skills, experience, and projects.",
  location: "Bengaluru, Karnataka, India",
  linkedin: "https://www.linkedin.com/in/prashant-timmapur-1152265b/",
  github: "https://github.com/prashanttimmapur",
  email: "prashant.timmapur@gmail.com",
};

export const stats = [
  { value: "12+", label: "Years Experience" },
  { value: "30+", label: "Projects Delivered" },
  { value: "5+", label: "Industry Domains" },
  { value: "25+", label: "Technologies" },
];

export const skillCategories = [
  {
    name: "Backend Development",
    icon: "⚙️",
    color: "#00d4ff",
    skills: [
      "Java",
      "Spring Boot",
      "Node.js",
      "Python",
      "REST APIs",
      "Microservices",
      "GraphQL",
      "Kafka",
    ],
  },
  {
    name: "Frontend Development",
    icon: "🎨",
    color: "#7c3aed",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML/CSS",
      "Tailwind CSS",
      "Redux",
      "Angular",
    ],
  },
  {
    name: "Cloud & DevOps",
    icon: "☁️",
    color: "#34d399",
    skills: [
      "AWS",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "Terraform",
      "Jenkins",
      "Linux",
      "Nginx",
    ],
  },
  {
    name: "Data & Databases",
    icon: "🗄️",
    color: "#f472b6",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "MySQL",
      "Elasticsearch",
      "DynamoDB",
    ],
  },
  {
    name: "Architecture & Practices",
    icon: "🏗️",
    color: "#fbbf24",
    skills: [
      "System Design",
      "Design Patterns",
      "Agile/Scrum",
      "TDD",
      "Code Reviews",
      "Performance Optimization",
    ],
  },
];

export const experience = [
  {
    epoch: 4,
    phase: "Leadership",
    title: "Senior Software Engineer",
    company: "Enterprise Tech Company",
    companyType: "Enterprise SaaS",
    period: "Jan 2022 – Present",
    domain: "Enterprise SaaS",
    domainColor: "#00d4ff",
    accuracy: 95,
    loss: 0.05,
    description:
      "Leading development of scalable microservices architecture serving millions of users, driving engineering best practices across teams.",
    highlights: [
      "Architected microservices platform handling 10M+ daily transactions",
      "Reduced system latency by 40% through performance optimization initiatives",
      "Mentored team of 8 engineers, establishing code review and CI/CD standards",
      "Led migration from monolith to microservices, improving deployment frequency by 5x",
    ],
    tech: [
      "Java",
      "Spring Boot",
      "AWS",
      "Kubernetes",
      "Kafka",
      "PostgreSQL",
      "React",
    ],
  },
  {
    epoch: 3,
    phase: "Growth",
    title: "Software Engineer",
    company: "Product Startup",
    companyType: "Product Development",
    period: "Jun 2019 – Dec 2021",
    domain: "Product Dev",
    domainColor: "#7c3aed",
    accuracy: 85,
    loss: 0.15,
    description:
      "Built full-stack applications for a fast-growing product company, contributing to core platform features and customer-facing dashboards.",
    highlights: [
      "Developed real-time analytics dashboard used by 500+ enterprise clients",
      "Built RESTful APIs serving 5M+ requests/day with 99.9% uptime",
      "Implemented automated testing pipeline reducing bug escape rate by 60%",
      "Contributed to open-source tooling adopted by the wider developer community",
    ],
    tech: [
      "Node.js",
      "React",
      "TypeScript",
      "MongoDB",
      "Docker",
      "Redis",
      "GraphQL",
    ],
  },
  {
    epoch: 2,
    phase: "Expansion",
    title: "Software Developer",
    company: "IT Services Firm",
    companyType: "IT Services",
    period: "Aug 2016 – May 2019",
    domain: "IT Services",
    domainColor: "#34d399",
    accuracy: 72,
    loss: 0.28,
    description:
      "Delivered enterprise solutions for multiple clients across banking, insurance, and e-commerce domains.",
    highlights: [
      "Delivered 10+ client projects across banking and e-commerce verticals",
      "Built payment processing module handling ₹100Cr+ monthly transactions",
      "Reduced deployment time from days to hours with CI/CD pipeline implementation",
      "Received 'Star Performer' recognition for consistent delivery excellence",
    ],
    tech: [
      "Java",
      "Spring",
      "Angular",
      "MySQL",
      "Jenkins",
      "Linux",
      "REST APIs",
    ],
  },
  {
    epoch: 1,
    phase: "Foundation",
    title: "Junior Developer",
    company: "Software Consultancy",
    companyType: "Consulting",
    period: "Jul 2013 – Jul 2016",
    domain: "Consulting",
    domainColor: "#f472b6",
    accuracy: 58,
    loss: 0.42,
    description:
      "Started career building web applications and internal tools, gaining foundational experience across the software development lifecycle.",
    highlights: [
      "Developed internal management tools used by 200+ employees",
      "Learned full SDLC from requirements gathering to production deployment",
      "Built customer portal reducing support tickets by 30%",
      "Completed certifications in Java and cloud fundamentals",
    ],
    tech: ["Java", "JavaScript", "HTML/CSS", "MySQL", "Git", "Linux"],
  },
];

export const featuredProjects = [
  {
    title: "Microservices Platform",
    client: "Enterprise Tech Company",
    domain: "Enterprise SaaS",
    domainColor: "#00d4ff",
    description:
      "Designed and built a cloud-native microservices platform with event-driven architecture serving millions of daily users.",
    impact: "10M+ daily transactions with 99.99% uptime",
    tech: ["Java", "Spring Boot", "Kafka", "Kubernetes", "PostgreSQL"],
  },
  {
    title: "Real-time Analytics Dashboard",
    client: "Product Startup",
    domain: "Analytics",
    domainColor: "#7c3aed",
    description:
      "Full-stack analytics platform providing real-time insights through interactive visualizations and customizable reports.",
    impact: "Used by 500+ enterprise clients for data-driven decisions",
    tech: ["React", "TypeScript", "Node.js", "MongoDB", "D3.js"],
  },
  {
    title: "Payment Processing Engine",
    client: "Banking Client",
    domain: "FinTech",
    domainColor: "#34d399",
    description:
      "High-throughput payment processing system handling multi-channel transactions with real-time fraud detection.",
    impact: "₹100Cr+ monthly transaction volume processed securely",
    tech: ["Java", "Spring Boot", "Redis", "MySQL", "AWS"],
  },
  {
    title: "E-commerce Platform",
    client: "Retail Client",
    domain: "E-commerce",
    domainColor: "#f472b6",
    description:
      "Scalable e-commerce platform with inventory management, order processing, and customer engagement features.",
    impact: "50% improvement in order processing speed",
    tech: ["Node.js", "React", "MongoDB", "Elasticsearch", "Docker"],
  },
  {
    title: "CI/CD Automation Framework",
    client: "Internal Tooling",
    domain: "DevOps",
    domainColor: "#fbbf24",
    description:
      "End-to-end CI/CD pipeline framework that automated build, test, and deployment processes across multiple teams.",
    impact: "Reduced deployment time from days to under 1 hour",
    tech: ["Jenkins", "Docker", "Terraform", "AWS", "Shell Scripting"],
  },
];

export const certifications = [
  {
    title: "AWS Solutions Architect",
    issuer: "Amazon Web Services",
    date: "2021",
    description:
      "Professional certification for designing distributed systems on AWS cloud infrastructure.",
  },
  {
    title: "Oracle Certified Java Professional",
    issuer: "Oracle",
    date: "2016",
    description:
      "Industry-recognized certification demonstrating proficiency in Java SE programming.",
  },
];

export const testimonials = [
  {
    text: "Prashant consistently delivers high-quality solutions and brings a thoughtful approach to complex technical challenges. His ability to mentor junior developers while driving architecture decisions makes him invaluable to any team.",
    author: "Engineering Manager",
    relationship: "Manager",
  },
  {
    text: "Working with Prashant was a game-changer for our project. He transformed our monolithic application into a well-structured microservices architecture, significantly improving our deployment velocity.",
    author: "Technical Lead",
    relationship: "Colleague",
  },
  {
    text: "Prashant has a rare combination of deep technical expertise and excellent communication skills. He can explain complex systems to stakeholders and translate business requirements into elegant technical solutions.",
    author: "Product Manager",
    relationship: "Cross-functional Partner",
  },
];

export const domains = [
  { name: "Enterprise SaaS", icon: "🏢" },
  { name: "FinTech", icon: "💳" },
  { name: "E-commerce", icon: "🛒" },
  { name: "Analytics", icon: "📊" },
  { name: "DevOps", icon: "🔧" },
  { name: "Cloud Infrastructure", icon: "☁️" },
];

export const skillJourney = [
  {
    skill: "Java",
    color: "#00d4ff",
    milestones: [
      { company: "Consultancy", year: 2013, level: 30 },
      { company: "IT Services", year: 2016, level: 60 },
      { company: "Startup", year: 2019, level: 75 },
      { company: "Enterprise", year: 2022, level: 95 },
    ],
  },
  {
    skill: "Cloud/AWS",
    color: "#34d399",
    milestones: [
      { company: "IT Services", year: 2017, level: 20 },
      { company: "Startup", year: 2019, level: 50 },
      { company: "Enterprise", year: 2022, level: 90 },
    ],
  },
  {
    skill: "React",
    color: "#7c3aed",
    milestones: [
      { company: "Startup", year: 2019, level: 40 },
      { company: "Enterprise", year: 2022, level: 80 },
    ],
  },
  {
    skill: "System Design",
    color: "#fbbf24",
    milestones: [
      { company: "IT Services", year: 2018, level: 25 },
      { company: "Startup", year: 2020, level: 55 },
      { company: "Enterprise", year: 2023, level: 90 },
    ],
  },
];

export const projectConnections = [
  {
    from: "Consultancy",
    to: "IT Services",
    sharedSkills: ["Java", "MySQL", "Linux"],
    strength: 3,
  },
  {
    from: "IT Services",
    to: "Startup",
    sharedSkills: ["REST APIs", "JavaScript", "CI/CD", "Docker"],
    strength: 4,
  },
  {
    from: "Startup",
    to: "Enterprise",
    sharedSkills: ["React", "Node.js", "Microservices", "Cloud", "Kafka"],
    strength: 5,
  },
  {
    from: "Consultancy",
    to: "Startup",
    sharedSkills: ["JavaScript", "Git"],
    strength: 2,
  },
  {
    from: "IT Services",
    to: "Enterprise",
    sharedSkills: ["Java", "Spring Boot", "System Design"],
    strength: 4,
  },
];

export const graphNodes = [
  {
    id: "Consultancy",
    domain: "Consulting",
    color: "#f472b6",
    years: "2013-2016",
    size: 2,
  },
  {
    id: "IT Services",
    domain: "IT Services",
    color: "#34d399",
    years: "2016-2019",
    size: 3,
  },
  {
    id: "Startup",
    domain: "Product Dev",
    color: "#7c3aed",
    years: "2019-2021",
    size: 3,
  },
  {
    id: "Enterprise",
    domain: "Enterprise SaaS",
    color: "#00d4ff",
    years: "2022-Now",
    size: 5,
  },
];
