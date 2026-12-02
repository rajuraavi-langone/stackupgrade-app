export type CourseCategory = 'cloud-devops' | 'software-fullstack' | 'enterprise-erp';

export interface CourseModule {
  id: string;
  title: string;
  duration: string;
  topics: string[];
}

export interface BatchSchedule {
  id: string;
  track: string;
  days: string;
  timing: string;
  startDate: string;
  seatsRemaining: number;
}

export interface CourseProgram {
  slug: string;
  shortName: string;
  title: string;
  vendorLabel: string;
  domainSubtitle: string;
  category: CourseCategory;
  duration: string;
  level: string;
  tagline: string;
  overview: string;
  highlights: string[];
  tools: string[];
  liveProject: {
    title: string;
    partnerContext: string;
    deliverable: string;
  };
  curriculum: CourseModule[];
  batches: BatchSchedule[];
}

export interface HeroSlide {
  id: string;
  kicker: string;
  headlinePrimary: string;
  headlineAccent: string;
  description: string;
  highlights: { title: string; subtitle: string }[];
  imageUrl: string;
  imageAlt: string;
}

export interface JourneyStep {
  stepNumber: string;
  label: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  metricNote: string;
}

export interface WhyChoosePillar {
  index: string;
  kicker: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  initials: string;
  name: string;
  role: string;
  course: string;
  rating: number;
  quote: string;
}

export interface HiringPartner {
  id: string;
  name: string;
  sector: string;
}

export const INSTITUTE_CONTACT = {
  brand: 'StackUpgrade',
  tagline: 'Get Skilled. Master Your Passion.',
  phoneDisplay: '+91 90528 16385',
  phoneHref: 'tel:+919052816385',
  whatsappNumber: '919052816385',
  email: 'stackupgrade@gmail.com',
  emailHref: 'mailto:stackupgrade@gmail.com',
  location: 'Hyderabad, India',
  trainedStat: '3000+ Trained and 2000+ Got Better Jobs',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    kicker: 'StackUpgrade · Online Live Batches',
    headlinePrimary: 'Get Skilled.',
    headlineAccent: 'Master Your Passion.',
    description:
      'Widely researched, cherry picked and industry approved IT training programs designed with real-time projects, interviews, and job support.',
    highlights: [
      { title: 'Industry-Approved Syllabi', subtitle: 'AWS, DevOps, Java, Azure, Full Stack, Python & ABAP' },
      { title: '3000+ Learners Trained', subtitle: '2000+ placed in leading global IT teams' },
    ],
    imageUrl: '/src/assets/images/mentor_cohort_hero_1796197332599.jpg',
    imageAlt: 'Five StackUpgrade software engineering mentors and cloud architects standing together in a Hyderabad studio office',
  },
  {
    id: 'slide-2',
    kicker: 'Interactive Virtual Classrooms',
    headlinePrimary: 'Online Classes',
    headlineAccent: 'With Live Batches.',
    description:
      'Collaborative web conferencing with screen sharing to conduct highly interactive live online teaching sessions — learn from anywhere.',
    highlights: [
      { title: 'Live Web Conferencing', subtitle: 'Screen sharing & interactive Q&A sessions' },
      { title: 'Diagrams & Hands-On Labs', subtitle: 'Weekday & weekend batches available' },
    ],
    imageUrl: '/src/assets/images/course_cloud_lab_1796195800733.jpg',
    imageAlt: 'Minimalist workspace with cloud architecture topology and code editor on laptop',
  },
  {
    id: 'slide-3',
    kicker: 'Industry Partner Project Design',
    headlinePrimary: 'Real-Time Projects',
    headlineAccent: 'With Partners.',
    description:
      'Take part in live project design supported by industry partners, including business and community organizations, so your portfolio proves real impact.',
    highlights: [
      { title: 'Production Architecture', subtitle: 'End-to-end deployment & monitoring labs' },
      { title: 'Code & Design Reviews', subtitle: 'Direct mentorship from working architects' },
    ],
    imageUrl: '/src/assets/images/corporate_workshop_1796195799911.jpg',
    imageAlt: 'Software engineering cohort collaborating around architecture whiteboards',
  },
  {
    id: 'slide-4',
    kicker: 'Dedicated Placement Acceleration',
    headlinePrimary: '24/7 Support &',
    headlineAccent: 'Interview Guidance.',
    description:
      'Our 24/7 support team and interview assistance program help you overcome technical blockers, clear mock rounds, and step into your next role with confidence.',
    highlights: [
      { title: '24/7 Doubt Resolution', subtitle: 'Continuous support across labs & assignments' },
      { title: 'Mock Interviews & Resume Prep', subtitle: 'Role-specific readiness for top employers' },
    ],
    imageUrl: '/src/assets/images/hyderabad_tech_hub_1796195800660.jpg',
    imageAlt: 'Modern technology campus in Hyderabad at golden hour',
  },
];

export const COURSES: CourseProgram[] = [
  {
    slug: 'aws',
    shortName: 'AWS',
    title: 'AWS Course Training',
    vendorLabel: 'Amazon Web Services',
    domainSubtitle: 'Cloud Platform',
    category: 'cloud-devops',
    duration: '8 Weeks · Live Online',
    level: 'Beginner to Solutions Architect',
    tagline: 'Get Certified at the Best AWS Training Institute and get trained by industry experts.',
    overview:
      'Master core and advanced AWS infrastructure with architectural diagrams, multi-AZ resilience labs, IAM security, serverless patterns, and production VPC topologies.',
    highlights: [
      'Trained by Industry Experts',
      'Real Time Projects & Interviews',
      '24/7 Support & Job Assistance',
    ],
    tools: ['EC2 & Auto Scaling', 'VPC & Route 53', 'IAM & KMS', 'S3 & RDS', 'Lambda & API Gateway', 'CloudFormation & CloudWatch'],
    liveProject: {
      title: 'Multi-Tier High-Availability E-Commerce Cloud Architecture',
      partnerContext: 'Industry partner deployment modeled on ap-south-2 multi-AZ design',
      deliverable: 'Automated VPC peering, ALB failover, RDS read replicas, and CloudWatch alarms',
    },
    curriculum: [
      {
        id: 'aws-m1',
        title: '01. Cloud Foundations, IAM & Identity Security',
        duration: 'Week 1',
        topics: [
          'AWS Global Infrastructure, Regions & Availability Zones',
          'IAM Users, Groups, Roles, Policies & Cross-Account Access',
          'AWS CLI, SDK setup & MFA governance',
        ],
      },
      {
        id: 'aws-m2',
        title: '02. Compute, Storage & Scalable Networking',
        duration: 'Weeks 2–4',
        topics: [
          'EC2 instance families, EBS snapshots, EFS & S3 lifecycle policies',
          'Custom VPC design, public/private subnets, NAT Gateways & NACLs',
          'Application Load Balancers & Auto Scaling Policies',
        ],
      },
      {
        id: 'aws-m3',
        title: '03. Databases, Serverless & Infrastructure as Code',
        duration: 'Weeks 5–6',
        topics: [
          'RDS Multi-AZ, DynamoDB partitioning & ElastiCache',
          'AWS Lambda, API Gateway, SQS & SNS event-driven workflows',
          'CloudFormation templates & CloudWatch observability',
        ],
      },
      {
        id: 'aws-m4',
        title: '04. Real-Time Partner Project & Certification Prep',
        duration: 'Weeks 7–8',
        topics: [
          'Live partner production deployment & cost optimization audit',
          'Solutions Architect Associate exam scenario drills',
          'Mock technical interviews & architecture whiteboard defense',
        ],
      },
    ],
    batches: [
      { id: 'aws-wd', track: 'Weekday Morning Batch', days: 'Mon – Fri', timing: '7:30 AM – 9:00 AM IST', startDate: 'Next Monday', seatsRemaining: 6 },
      { id: 'aws-we', track: 'Weekend Intensive Batch', days: 'Sat – Sun', timing: '10:00 AM – 1:00 PM IST', startDate: 'This Saturday', seatsRemaining: 4 },
    ],
  },
  {
    slug: 'devops',
    shortName: 'DevOps',
    title: 'DevOps Course Training',
    vendorLabel: 'DevOps Engineering',
    domainSubtitle: 'CI/CD & Automation',
    category: 'cloud-devops',
    duration: '10 Weeks · Live Online',
    level: 'Beginner to Production SRE',
    tagline: 'Get Certified at the Best DevOps Training Institute and get trained by industry experts.',
    overview:
      'Build end-to-end automated software delivery pipelines using Linux, Git, Docker, Kubernetes, Terraform, Jenkins, and Prometheus monitoring.',
    highlights: [
      'Trained by Industry Experts',
      'Real Time Projects & Interviews',
      '24/7 Support & Job Assistance',
    ],
    tools: ['Linux & Shell', 'Git & GitHub Actions', 'Jenkins CI/CD', 'Docker & Kubernetes', 'Terraform & Ansible', 'Prometheus & Grafana'],
    liveProject: {
      title: 'Zero-Downtime Microservices CI/CD Pipeline on EKS',
      partnerContext: 'Partner SaaS release automation with GitOps & Terraform',
      deliverable: 'Automated build, container scanning, Helm rollout, and Grafana alerting',
    },
    curriculum: [
      {
        id: 'dev-m1',
        title: '01. Linux Administration, Networking & Git Workflows',
        duration: 'Weeks 1–2',
        topics: [
          'Linux processes, systemd, permissions, SSH & Bash automation',
          'Git branching strategies, pull request gates & release tagging',
        ],
      },
      {
        id: 'dev-m2',
        title: '02. Continuous Integration & Containerization',
        duration: 'Weeks 3–5',
        topics: [
          'Jenkins declarative pipelines, shared libraries & SonarQube checks',
          'Docker multi-stage builds, networking, volumes & container security',
        ],
      },
      {
        id: 'dev-m3',
        title: '03. Kubernetes Orchestration & Infrastructure as Code',
        duration: 'Weeks 6–8',
        topics: [
          'Kubernetes Pods, Deployments, Services, Ingress & Helm charts',
          'Terraform state management, modules & Ansible playbooks',
        ],
      },
      {
        id: 'dev-m4',
        title: '04. Observability, Partner Project & Interview Drills',
        duration: 'Weeks 9–10',
        topics: [
          'Prometheus metrics, Grafana dashboards & centralized logging',
          'Live partner release pipeline capstone & SRE mock interviews',
        ],
      },
    ],
    batches: [
      { id: 'dev-wd', track: 'Weekday Evening Batch', days: 'Mon – Fri', timing: '8:00 PM – 9:30 PM IST', startDate: 'Next Monday', seatsRemaining: 5 },
      { id: 'dev-we', track: 'Weekend Live Batch', days: 'Sat – Sun', timing: '9:30 AM – 12:30 PM IST', startDate: 'This Saturday', seatsRemaining: 7 },
    ],
  },
  {
    slug: 'java',
    shortName: 'Java',
    title: 'Java Course Training',
    vendorLabel: 'Java Programming',
    domainSubtitle: 'Enterprise Backend',
    category: 'software-fullstack',
    duration: '10 Weeks · Live Online',
    level: 'Core Foundations to Spring Boot',
    tagline: 'Get Certified at the Best Java Training Institute and get trained by industry experts.',
    overview:
      'Develop strong object-oriented foundations and build production RESTful microservices with Core Java, Collections, SQL, Spring Boot, and Hibernate.',
    highlights: [
      'Trained by Industry Experts',
      'Real Time Projects & Interviews',
      '24/7 Support & Job Assistance',
    ],
    tools: ['Core Java 17+', 'OOP & Collections', 'Spring Boot 3', 'Spring Data JPA', 'MySQL / PostgreSQL', 'JUnit & Postman'],
    liveProject: {
      title: 'Enterprise Banking & Order Ledger Microservice Suite',
      partnerContext: 'Multi-service Spring Boot backend with JWT security',
      deliverable: 'REST APIs, relational schema migrations, unit tests & Docker packaging',
    },
    curriculum: [
      {
        id: 'java-m1',
        title: '01. Core Java, OOP Design & Exception Handling',
        duration: 'Weeks 1–3',
        topics: [
          'JVM internals, classes, interfaces, polymorphism & SOLID design',
          'Generics, Collections Framework, Streams API & Lambdas',
        ],
      },
      {
        id: 'java-m2',
        title: '02. Multithreading, JDBC & Relational Databases',
        duration: 'Weeks 4–5',
        topics: [
          'Concurrency utilities, Executors & thread safety',
          'SQL joins, indexing, transactions & JDBC integration',
        ],
      },
      {
        id: 'java-m3',
        title: '03. Spring Boot, Hibernate & REST Microservices',
        duration: 'Weeks 6–8',
        topics: [
          'Dependency Injection, Spring MVC, REST controllers & validation',
          'Spring Data JPA, Hibernate mappings & Spring Security JWT',
        ],
      },
      {
        id: 'java-m4',
        title: '04. Capstone Delivery & Coding Interview Prep',
        duration: 'Weeks 9–10',
        topics: [
          'Partner backend project with JUnit 5 & Mockito test coverage',
          'DSA problem solving & enterprise Java mock interviews',
        ],
      },
    ],
    batches: [
      { id: 'java-wd', track: 'Weekday Morning Batch', days: 'Mon – Fri', timing: '8:00 AM – 9:30 AM IST', startDate: 'Next Monday', seatsRemaining: 8 },
      { id: 'java-we', track: 'Weekend Track', days: 'Sat – Sun', timing: '11:00 AM – 2:00 PM IST', startDate: 'This Saturday', seatsRemaining: 5 },
    ],
  },
  {
    slug: 'azure',
    shortName: 'Azure',
    title: 'Azure Course Training',
    vendorLabel: 'Microsoft Azure',
    domainSubtitle: 'Cloud Services',
    category: 'cloud-devops',
    duration: '8 Weeks · Live Online',
    level: 'AZ-104 & AZ-400 Aligned',
    tagline: 'Get Certified at the Best Azure Training Institute and get trained by industry experts.',
    overview:
      'Architect, secure, and automate Microsoft Azure workloads across Entra ID, Virtual Networks, AKS, Azure DevOps Pipelines, and Bicep/ARM templates.',
    highlights: [
      'Trained by Industry Experts',
      'Real Time Projects & Interviews',
      '24/7 Support & Job Assistance',
    ],
    tools: ['Azure Entra ID', 'VNets & Load Balancer', 'App Service & Functions', 'AKS Containers', 'Azure DevOps', 'Bicep & Monitor'],
    liveProject: {
      title: 'Enterprise Hybrid Cloud Migration & Azure DevOps Pipeline',
      partnerContext: 'Multi-region enterprise web application hosted on Azure',
      deliverable: 'Hub-and-spoke VNet, Key Vault secrets, Azure Pipelines & Log Analytics',
    },
    curriculum: [
      {
        id: 'az-m1',
        title: '01. Azure Governance, Subscriptions & Entra ID',
        duration: 'Weeks 1–2',
        topics: [
          'Management groups, RBAC, Azure Policy & cost governance',
          'Microsoft Entra ID identity protection & conditional access',
        ],
      },
      {
        id: 'az-m2',
        title: '02. Virtual Networking, Storage & Compute',
        duration: 'Weeks 3–4',
        topics: [
          'Azure VNets, peering, NSGs, Application Gateway & VPNs',
          'Azure Storage accounts, VMs, Scale Sets & App Services',
        ],
      },
      {
        id: 'az-m3',
        title: '03. Azure Kubernetes, Serverless & DevOps',
        duration: 'Weeks 5–6',
        topics: [
          'AKS clusters, Azure Container Registry & Azure Functions',
          'Azure DevOps YAML pipelines & Bicep infrastructure automation',
        ],
      },
      {
        id: 'az-m4',
        title: '04. Certification Lab & Interview Coaching',
        duration: 'Weeks 7–8',
        topics: [
          'End-to-end partner project architecture review',
          'AZ-104 scenario practice & mock technical interviews',
        ],
      },
    ],
    batches: [
      { id: 'az-wd', track: 'Weekday Evening Batch', days: 'Mon – Fri', timing: '7:00 PM – 8:30 PM IST', startDate: 'Next Monday', seatsRemaining: 6 },
      { id: 'az-we', track: 'Weekend Batch', days: 'Sat – Sun', timing: '10:00 AM – 1:00 PM IST', startDate: 'This Saturday', seatsRemaining: 5 },
    ],
  },
  {
    slug: 'full-stack',
    shortName: 'Full Stack',
    title: 'Full Stack Development',
    vendorLabel: 'Full Stack Development',
    domainSubtitle: 'Web Engineering',
    category: 'software-fullstack',
    duration: '12 Weeks · Live Online',
    level: 'Zero to Production Engineer',
    tagline: 'Build modern full-stack web applications with guided live architecture sessions and partner projects.',
    overview:
      'Go from clean semantic HTML, CSS, and TypeScript to React interfaces, Node.js/Express APIs, relational/NoSQL databases, and cloud deployment.',
    highlights: [
      'Trained by Industry Experts',
      'Real Time Projects & Interviews',
      '24/7 Support & Job Assistance',
    ],
    tools: ['TypeScript & ES2024', 'React & Next.js', 'Tailwind CSS', 'Node.js & Express', 'PostgreSQL & MongoDB', 'Git & Cloud Deploy'],
    liveProject: {
      title: 'Multi-Tenant SaaS Learning & Cohort Portal',
      partnerContext: 'Production full-stack platform with role-based auth & analytics',
      deliverable: 'Responsive React UI, REST APIs, database schema & CI deployment',
    },
    curriculum: [
      {
        id: 'fs-m1',
        title: '01. Modern Web Foundations & TypeScript',
        duration: 'Weeks 1–3',
        topics: [
          'Semantic HTML5, responsive CSS Grid/Flexbox & Tailwind CSS',
          'JavaScript/TypeScript fundamentals, async patterns & DOM mastery',
        ],
      },
      {
        id: 'fs-m2',
        title: '02. Frontend Engineering with React',
        duration: 'Weeks 4–6',
        topics: [
          'Component architecture, Hooks, state management & routing',
          'Accessible forms, validation, performance & testing',
        ],
      },
      {
        id: 'fs-m3',
        title: '03. Backend APIs, Databases & Authentication',
        duration: 'Weeks 7–9',
        topics: [
          'Node.js, Express REST architecture & middleware security',
          'PostgreSQL & MongoDB data modeling, JWT auth & caching',
        ],
      },
      {
        id: 'fs-m4',
        title: '04. Cloud Deployment, Partner Project & Hiring Prep',
        duration: 'Weeks 10–12',
        topics: [
          'Dockerizing full-stack apps & deploying to AWS / Vercel',
          'Partner capstone review, portfolio polish & technical mock rounds',
        ],
      },
    ],
    batches: [
      { id: 'fs-wd', track: 'Weekday Evening Batch', days: 'Mon – Fri', timing: '7:30 PM – 9:00 PM IST', startDate: 'Next Monday', seatsRemaining: 4 },
      { id: 'fs-we', track: 'Weekend Cohort', days: 'Sat – Sun', timing: '2:00 PM – 5:00 PM IST', startDate: 'This Saturday', seatsRemaining: 6 },
    ],
  },
  {
    slug: 'python',
    shortName: 'Python',
    title: 'Python Course Training',
    vendorLabel: 'Python Development',
    domainSubtitle: 'Scripting & Apps',
    category: 'software-fullstack',
    duration: '8 Weeks · Live Online',
    level: 'Beginner Friendly to Automation & APIs',
    tagline: 'Get Certified at the Best Python Training Institute and get trained by industry experts.',
    overview:
      'Learn Python cleanly from first principles—data structures, automation scripting, Django/FastAPI backends, and data processing pipelines.',
    highlights: [
      'Trained by Industry Experts',
      'Real Time Projects & Interviews',
      '24/7 Support & Job Assistance',
    ],
    tools: ['Python 3.12', 'Data Structures', 'FastAPI & Django', 'SQL & ORM', 'Pytest', 'Automation & Cloud SDKs'],
    liveProject: {
      title: 'Automated Cloud Ops & API Analytics Backend',
      partnerContext: 'FastAPI service integrating scheduled automation & reporting',
      deliverable: 'Typed REST endpoints, automated tests, database persistence & CLI tools',
    },
    curriculum: [
      {
        id: 'py-m1',
        title: '01. Python Core, Data Structures & Modularity',
        duration: 'Weeks 1–2',
        topics: [
          'Control flow, comprehensions, functions, decorators & typing',
          'File I/O, JSON/CSV automation & virtual environments',
        ],
      },
      {
        id: 'py-m2',
        title: '02. Object-Oriented Python & Testing',
        duration: 'Weeks 3–4',
        topics: [
          'Classes, dataclasses, error handling & clean packaging',
          'Unit testing with Pytest and logging best practices',
        ],
      },
      {
        id: 'py-m3',
        title: '03. Web APIs with FastAPI & Django',
        duration: 'Weeks 5–6',
        topics: [
          'Building typed APIs with FastAPI & Pydantic validation',
          'Database integration, authentication & ORM migrations',
        ],
      },
      {
        id: 'py-m4',
        title: '04. Real-Time Project & Interview Readiness',
        duration: 'Weeks 7–8',
        topics: [
          'Partner automation capstone & GitHub portfolio walk-through',
          'Coding rounds & Python technical interview simulations',
        ],
      },
    ],
    batches: [
      { id: 'py-wd', track: 'Weekday Morning Batch', days: 'Mon – Fri', timing: '7:30 AM – 9:00 AM IST', startDate: 'Next Monday', seatsRemaining: 7 },
      { id: 'py-we', track: 'Weekend Batch', days: 'Sat – Sun', timing: '10:30 AM – 1:30 PM IST', startDate: 'This Saturday', seatsRemaining: 6 },
    ],
  },
  {
    slug: 'abap',
    shortName: 'ABAP',
    title: 'ABAP Course Training',
    vendorLabel: 'SAP ABAP',
    domainSubtitle: 'Enterprise ERP',
    category: 'enterprise-erp',
    duration: '10 Weeks · Live Online',
    level: 'ERP Foundations to S/4HANA ABAP',
    tagline: 'Get Certified at the Best SAP ABAP Training Institute and get trained by industry experts.',
    overview:
      'Master enterprise SAP development including Data Dictionary, ALV Reports, BAPI/RFC, Enhancements, SmartForms/Adobe Forms, OData, and ABAP on HANA.',
    highlights: [
      'Trained by Industry Experts',
      'Real Time Projects & Interviews',
      '24/7 Support & Job Assistance',
    ],
    tools: ['SAP GUI & ADT', 'ABAP Dictionary', 'ALV & Modularization', 'BAPI & BADI', 'OData & CDS Views', 'S/4HANA Concepts'],
    liveProject: {
      title: 'Enterprise Order-to-Cash Custom Enhancement & OData Reporting',
      partnerContext: 'Real-world ERP workflow customization & Fiori backend integration',
      deliverable: 'Custom DDIC objects, interactive ALV, BAPI extension & CDS View OData service',
    },
    curriculum: [
      {
        id: 'abap-m1',
        title: '01. SAP ERP Architecture & ABAP Data Dictionary',
        duration: 'Weeks 1–3',
        topics: [
          'SAP landscape, R/3 & S/4HANA workbench navigation',
          'Transparent tables, domains, data elements, views & search helps',
        ],
      },
      {
        id: 'abap-m2',
        title: '02. Classical, Interactive & ALV Reporting',
        duration: 'Weeks 4–5',
        topics: [
          'Internal tables, Open SQL optimization & modularization',
          'OO ALV grids, custom events & screen programming',
        ],
      },
      {
        id: 'abap-m3',
        title: '03. Interfaces, Conversions & Enhancements',
        duration: 'Weeks 6–8',
        topics: [
          'BDC, LSMW, RFCs, BAPIs & IDoc integration fundamentals',
          'User Exits, Customer Exits, Enhancement Framework & BADIs',
        ],
      },
      {
        id: 'abap-m4',
        title: '04. ABAP on HANA, CDS Views & Interview Coaching',
        duration: 'Weeks 9–10',
        topics: [
          'Core Data Services (CDS), AMDP & OData service exposure',
          'Real-time ERP ticket simulations & SAP ABAP interview prep',
        ],
      },
    ],
    batches: [
      { id: 'abap-wd', track: 'Weekday Evening Batch', days: 'Mon – Fri', timing: '8:30 PM – 10:00 PM IST', startDate: 'Next Monday', seatsRemaining: 5 },
      { id: 'abap-we', track: 'Weekend Batch', days: 'Sat – Sun', timing: '9:00 AM – 12:00 PM IST', startDate: 'This Saturday', seatsRemaining: 4 },
    ],
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    stepNumber: '01',
    label: 'Virtual Online Classrooms',
    tag: 'Step 01 · Live Instruction',
    title: 'Interactive Virtual Classrooms',
    subtitle: 'Collaborative web conferencing with screen sharing & live architecture diagrams',
    description:
      'Every session runs live with experienced practitioners. Instructors walk through concepts using real cloud consoles, whiteboard diagrams, and live debugging—never pre-recorded slides.',
    bullets: [
      'Real-time screen sharing and interactive Q&A during every class',
      'Small-cohort batch cadence for individual doubt resolution',
      'Session recordings & architectural diagrams shared after class',
    ],
    metricNote: 'Weekday & weekend live batches',
  },
  {
    stepNumber: '02',
    label: 'Go Digital — Learn From Anywhere',
    tag: 'Step 02 · Flexible Access',
    title: 'Digital Learning Without Boundaries',
    subtitle: 'Structured online batches for IT & non-IT learners',
    description:
      'Don’t let your location disrupt your learning – learn by going digital. Join structured weekday or weekend batches from anywhere with crystal-clear fundamentals.',
    bullets: [
      'Learn from anywhere with live instructor guidance',
      'Widely researched & industry-approved curriculum',
      'Beginner-friendly pace with strong fundamentals for non-IT switchers',
    ],
    metricNote: '3000+ Trained and 2000+ Got Better Jobs',
  },
  {
    stepNumber: '03',
    label: 'Live Projects With Partners',
    tag: 'Step 03 · Hands-On Design',
    title: 'Industry Partner Project Design',
    subtitle: 'Real-world systems built alongside business & community partners',
    description:
      'We offer Live Projects and the opportunity to take part in project design supported by industry partners including business and community organizations.',
    bullets: [
      'Move beyond toy exercises to production-realistic deployments',
      'Architecture reviews and Git workflow discipline with mentors',
      'Walk into interviews able to explain real implementation trade-offs',
    ],
    metricNote: 'Real-time production capstones',
  },
  {
    stepNumber: '04',
    label: '24/7 Support',
    tag: 'Step 04 · Continuous Guidance',
    title: '24/7 Live Student Support Team',
    subtitle: 'Dedicated mentors whenever lab or concept blockers arise',
    description:
      'Got queries? Our 24/7 live support team goes the extra mile so you have an easy, confident, and uninterrupted learning experience with StackUpgrade.',
    bullets: [
      'Fast resolution for cloud lab, pipeline, and environment issues',
      '1-on-1 concept reinforcement sessions when you need extra clarity',
      'Continuous guidance from enrollment through offer acceptance',
    ],
    metricNote: 'Round-the-clock technical assistance',
  },
  {
    stepNumber: '05',
    label: 'Job & Interview Assistance',
    tag: 'Step 05 · Career Transition',
    title: 'Interview & Job Placement Support',
    subtitle: 'Targeted mock interviews, resume engineering & hiring readiness',
    description:
      'Our interview assistance helps you overcome interview anxiety, articulate real project decisions clearly, and walk into your next technical round ready to earn your dream job.',
    bullets: [
      'Role-specific mock interviews with detailed technical feedback',
      'ATS-aligned resume structuring around real project deliverables',
      'Guidance for service, product, and global consulting hiring loops',
    ],
    metricNote: '2000+ learners placed in better roles',
  },
];

export const WHY_CHOOSE_PILLARS: WhyChoosePillar[] = [
  {
    index: '01',
    kicker: 'Expert Trainers',
    title: 'Learn from the best',
    description: 'We don’t settle or let you settle for nothing less than the BEST.',
  },
  {
    index: '02',
    kicker: 'Career Upskilling',
    title: 'Boost your career',
    description: 'More than 70% of current jobs are evolving with new technical skills — build durable expertise before the market shifts.',
  },
  {
    index: '03',
    kicker: 'Online Batches',
    title: 'Go digital',
    description: 'Don’t let your location disrupt your learning – learn seamlessly from anywhere through structured live batches.',
  },
  {
    index: '04',
    kicker: 'Hands-On Design',
    title: 'Live Projects With Partners',
    description: 'We offer Live Projects and the opportunity to take part in project design supported by industry partners including business and community organizations.',
  },
  {
    index: '05',
    kicker: 'Interview Prep',
    title: 'Job & Interview Assistance',
    description: 'Our interview assistance helps you overcome your fears, walk into your next interview with confidence, and land your dream job.',
  },
];

export const HIRING_PARTNERS_ROW_1: HiringPartner[] = [
  { id: 'infosys', name: 'Infosys', sector: 'IT Services & Cloud' },
  { id: 'tcs', name: 'TCS', sector: 'Enterprise Tech' },
  { id: 'wipro', name: 'Wipro', sector: 'Digital & Cloud' },
  { id: 'cognizant', name: 'Cognizant', sector: 'Technology Solutions' },
  { id: 'hcltech', name: 'HCLTech', sector: 'Engineering & Cloud' },
  { id: 'accenture', name: 'Accenture', sector: 'Cloud & DevOps' },
  { id: 'capgemini', name: 'Capgemini', sector: 'Enterprise IT' },
  { id: 'tech-mahindra', name: 'Tech Mahindra', sector: 'Digital Transformation' },
  { id: 'ibm', name: 'IBM', sector: 'Hybrid Cloud & AI' },
];

export const HIRING_PARTNERS_ROW_2: HiringPartner[] = [
  { id: 'aws', name: 'Amazon Web Services', sector: 'Cloud Infrastructure' },
  { id: 'microsoft', name: 'Microsoft', sector: 'Azure & Enterprise' },
  { id: 'oracle', name: 'Oracle', sector: 'Database & Cloud' },
  { id: 'sap', name: 'SAP', sector: 'Enterprise Systems' },
  { id: 'deloitte', name: 'Deloitte', sector: 'Tech Consulting' },
  { id: 'epam', name: 'EPAM', sector: 'Software Engineering' },
  { id: 'globallogic', name: 'GlobalLogic', sector: 'Product Engineering' },
  { id: 'citrix', name: 'Citrix', sector: 'Cloud & Networking' },
  { id: 'cloudify', name: 'Cloudify', sector: 'Cloud Orchestration' },
];

export const HIRING_PARTNERS_ROW_3: HiringPartner[] = [
  { id: 'quantela', name: 'Quantela', sector: 'Smart Cloud Analytics' },
  { id: 'valuelabs', name: 'ValueLabs', sector: 'Digital Product Tech' },
  { id: 'cigniti', name: 'Cigniti', sector: 'Quality Engineering' },
  { id: 'webnox', name: 'Webnox Technologies', sector: 'Enterprise Software' },
  { id: 'synchronoss', name: 'Synchronoss', sector: 'Cloud Platforms' },
  { id: 'surveyheart', name: 'SurveyHeart', sector: 'SaaS & Data' },
  { id: 'nanoheal', name: 'Nanoheal', sector: 'Automation Platforms' },
  { id: 'benchmark', name: 'Benchmark', sector: 'Technology Consulting' },
  { id: 'cendrol', name: 'Cendrol', sector: 'Engineering Services' },
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    initials: 'AR',
    name: 'Akshay Reddy',
    role: 'Student',
    course: 'AWS & DevOps',
    rating: 5,
    quote:
      'StackUpgrade training is best, rock solid basics. AWS and DevOps training I have joined – StackUpgrade training is best, rock solid basics and expert level explanation with diagrams, the foundation for AWS and DevOps what StackUpgrade provided was utmost best, keep training like this StackUpgrade Thank you!',
  },
  {
    id: 'rev-2',
    initials: 'SP',
    name: 'Shankar Patil',
    role: 'Student',
    course: 'AWS & DevOps',
    rating: 5,
    quote:
      'Excellent in approach to teaching all the concepts. I opted for AWS and DevOps courses offered by StackUpgrade. The approach to teaching all the concepts was excellent. Kudos and I highly recommend getting your training done from this institute. Thank you.',
  },
  {
    id: 'rev-3',
    initials: 'NA',
    name: 'Nidhi Ashtikar',
    role: 'Student',
    course: 'AWS',
    rating: 5,
    quote:
      'Wonderful experience with StackUpgrade. It was a wonderful experience with StackUpgrade, AWS was taught very well and all the concepts are clear.',
  },
  {
    id: 'rev-4',
    initials: 'ST',
    name: 'Shubham Thaware',
    role: 'Student',
    course: 'AWS',
    rating: 5,
    quote:
      'Recommended to all who are looking for an AWS course. I joined the AWS class one month ago, and our StackUpgrade trainer covered all topics which are required for the course and explained very well with examples. I had a great experience. Recommended to all who are looking for an AWS course.',
  },
  {
    id: 'rev-5',
    initials: 'RN',
    name: 'Rupak Nayak',
    role: 'Student',
    course: 'IT Foundation',
    rating: 5,
    quote:
      'Thanks to StackUpgrade. The excellent teaching style and being a non-IT professional. I can say the best institute to gain knowledge from.',
  },
  {
    id: 'rev-6',
    initials: 'VM',
    name: 'Venugopal Muddapati',
    role: 'Student',
    course: 'Cloud & Engineering',
    rating: 5,
    quote:
      'Teaching skills are too good. StackUpgrade is having good knowledge. The teaching skills are too good.',
  },
  {
    id: 'rev-7',
    initials: 'AK',
    name: 'Ankit Kumar',
    role: 'Student',
    course: 'Cloud Training',
    rating: 5,
    quote: 'Good knowledge on course. Great Faculty with good knowledge on course.',
  },
];

export const FEATURED_ARTICLE = {
  kicker: 'Industry Insight · Featured Article',
  date: 'November 2022',
  regionCode: 'ap-south-2',
  regionName: 'AWS Asia Pacific (Hyderabad)',
  investment: 'Rs 36,000 Cr',
  availabilityZones: '3 AZs',
  title:
    'AWS launches second infrastructure region in Hyderabad, plans to invest Rs 36,000 crore in India by 2030',
  summary:
    'Amazon Web Services (AWS) launched its second infrastructure region in India—the AWS Asia Pacific (Hyderabad) Region—with three Availability Zones, alongside a planned investment of Rs 36,000 crore in India by 2030 to support cloud adoption and enterprise growth.',
  paragraphs: [
    'Amazon Web Services (AWS) officially launched its second cloud infrastructure region in India—the AWS Asia Pacific (Hyderabad) Region (ap-south-2)—comprising three independent Availability Zones designed for ultra-low latency, fault tolerance, and data residency.',
    'Alongside the regional launch, AWS announced a planned capital investment of Rs 36,000 crore (approximately $4.4 billion USD) in India by 2030, accelerating cloud migration across financial services, healthcare, public sector, and high-growth technology enterprises.',
    'For cloud and DevOps engineers based in Hyderabad and across India, local multi-AZ availability translates directly into sustained enterprise demand for certified AWS architects, CI/CD automation specialists, Kubernetes engineers, and cloud-native full-stack developers.',
    'At StackUpgrade in Hyderabad, our AWS and DevOps training tracks are built directly around real-world multi-AZ architectures, disaster recovery topologies, and partner-led deployments so learners are prepared for the projects hiring teams are building right now.',
  ],
};

export const QUICK_SUPPORT_ANSWERS: { id: string; question: string; answer: string }[] = [
  {
    id: 'batches',
    question: 'When do the next live online batches start?',
    answer:
      'New weekday (morning/evening IST) and weekend cohorts start every week across AWS, DevOps, Java, Azure, Full Stack, Python, and ABAP. Share your preferred slot in the callback form for an exact seat confirmation.',
  },
  {
    id: 'non-it',
    question: 'Can non-IT professionals join these programs?',
    answer:
      'Yes. We begin from rock-solid basics using visual diagrams and step-by-step live labs—many of our 2,000+ placed learners transitioned smoothly from non-IT backgrounds.',
  },
  {
    id: 'projects',
    question: 'Do courses include real-time projects and job support?',
    answer:
      'Every program includes live projects supported by industry partners, 24/7 technical doubt assistance, resume structuring, and role-specific mock interviews.',
  },
  {
    id: 'corporate',
    question: 'Do you offer customized corporate team training?',
    answer:
      'Yes. We tailor private virtual classrooms, architecture workshops, and upskilling tracks for enterprise engineering teams and leaders.',
  },
];
