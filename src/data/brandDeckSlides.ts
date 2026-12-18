export type BrandDeckSlideLayout =
  | 'cover'
  | 'pillars'
  | 'programs'
  | 'logo-anatomy'
  | 'logo-colors'
  | 'site-colors'
  | 'delivery'
  | 'outcomes';

export interface ColorMeaningToken {
  name: string;
  hex: string;
  partUsed: string;
  indicates: string;
  textLight?: boolean;
}

export interface SlideHighlight {
  title: string;
  detail: string;
  label?: string;
}

export interface BrandDeckSlide {
  pageNumber: number;
  kicker: string;
  title: string;
  subtitle: string;
  layout: BrandDeckSlideLayout;
  theme: 'dark' | 'light';
  imageUrl: string;
  imageAlt: string;
  secondaryImageUrl?: string;
  secondaryImageAlt?: string;
  highlights: SlideHighlight[];
  colorTokens?: ColorMeaningToken[];
  stats?: { value: string; label: string }[];
}

export const BRAND_DECK_SLIDES: BrandDeckSlide[] = [
  {
    pageNumber: 1,
    kicker: 'StackUpgrade · Brand & Value Deck',
    title: 'Why Choose StackUpgrade?',
    subtitle:
      'Get Skilled. Master Your Passion. How our industry-approved courses, live mentorship, and visual identity work together to accelerate IT careers.',
    layout: 'cover',
    theme: 'dark',
    imageUrl: '/src/assets/images/mentor_cohort_hero_1796197332599.jpg',
    imageAlt: 'StackUpgrade engineering mentors and cloud architects in studio',
    secondaryImageUrl: '/assets/stackupgrade-logo.png',
    secondaryImageAlt: 'StackUpgrade official logo mark and wordmark',
    highlights: [
      {
        label: 'Focus',
        title: '10 Career-Ready Programs',
        detail: 'Cloud & DevOps, Multi-Cloud Data Engineering, Cisco Networking & Linux',
      },
      {
        label: 'Method',
        title: 'Live Batches + Real Projects',
        detail: 'Interactive web sessions, architecture diagrams & partner deployments',
      },
    ],
    stats: [
      { value: '3,000+', label: 'Students Trained' },
      { value: '2,000+', label: 'Got Better Jobs' },
      { value: '10', label: 'Specialized Tracks' },
      { value: '24/7', label: 'Live Technical Support' },
    ],
  },
  {
    pageNumber: 2,
    kicker: '02 · Core Value Proposition',
    title: 'Why Learners Choose StackUpgrade Over Recorded Videos',
    subtitle:
      'Every element of our training model is structured to help both IT professionals and non-IT switchers move from basics to production confidence.',
    layout: 'pillars',
    theme: 'light',
    imageUrl: '/src/assets/images/hero_coaching_studio_1796195800546.jpg',
    imageAlt: 'Senior StackUpgrade trainer walking learners through live architecture diagrams',
    highlights: [
      {
        label: '01 · Live Instruction',
        title: 'Online Classes With Live Batches',
        detail:
          'Collaborative web conferencing with screen sharing, architecture whiteboards, and real-time Q&A on weekday and weekend schedules.',
      },
      {
        label: '02 · Hands-On Design',
        title: 'Live Projects With Industry Partners',
        detail:
          'Learners design and deploy multi-AZ cloud pipelines, data lakes, and enterprise routing topologies rather than isolated toy exercises.',
      },
      {
        label: '03 · Zero Blockers',
        title: '24/7 Live Support Team',
        detail:
          'Continuous mentor access to resolve cloud lab, Linux permission, Terraform, or pipeline errors without losing momentum.',
      },
      {
        label: '04 · Career Launch',
        title: 'Job & Interview Assistance',
        detail:
          'Role-specific mock interviews, ATS resume structuring, and architectural decision coaching until job offer acceptance.',
      },
    ],
  },
  {
    pageNumber: 3,
    kicker: '03 · Focused Curriculum Scope',
    title: '10 Cherry-Picked Tracks Across Cloud, Data & Infrastructure',
    subtitle:
      'Rather than diluting focus across generic topics, StackUpgrade teaches 10 high-demand tracks backed by 27+ hiring partner ecosystems.',
    layout: 'programs',
    theme: 'light',
    imageUrl: '/src/assets/images/network_linux_lab_1796215022769.jpg',
    imageAlt: 'Dual-monitor network topology and Linux SSH engineering workspace',
    secondaryImageUrl: '/src/assets/images/course_cloud_lab_1796195800733.jpg',
    secondaryImageAlt: 'Cloud architecture topology and pipeline code workspace',
    highlights: [
      {
        label: 'Cloud & DevOps (3 Tracks)',
        title: 'AWS DevOps · Azure DevOps · GCP DevOps',
        detail: 'Terraform IaC, Docker, Kubernetes (EKS, AKS, GKE), CI/CD pipelines & SRE observability.',
      },
      {
        label: 'Data Engineering (3 Tracks)',
        title: 'AWS Data Eng · Azure Data Eng · GCP Data Eng',
        detail: 'S3/ADLS/GCS lakes, Glue, Databricks, PySpark, BigQuery, Dataflow, Snowflake & Redshift.',
      },
      {
        label: 'Networking & Linux (4 Tracks)',
        title: 'CCNA · CCNP · Hardware & Networking · Linux Administration',
        detail: 'IP subnetting, OSPF/BGP routing, PC hardware/RAID, RHEL/Ubuntu servers & Bash scripting.',
      },
    ],
    stats: [
      { value: 'Infosys · TCS · Wipro', label: 'Global IT Hiring Partners' },
      { value: 'AWS · Microsoft · Oracle · SAP', label: 'Cloud & Enterprise Leaders' },
    ],
  },
  {
    pageNumber: 4,
    kicker: '04 · Brand Identity Anatomy',
    title: 'Why We Chose the StackUpgrade Logo',
    subtitle:
      'Every shape in our emblem reflects how a learner grows—from building a strong technical foundation to graduating into a higher career tier.',
    layout: 'logo-anatomy',
    theme: 'dark',
    imageUrl: '/assets/stackupgrade-logo.png',
    imageAlt: 'StackUpgrade transparent 3D isometric stacked graduation cap logo',
    highlights: [
      {
        label: 'Element 01',
        title: 'Three Isometric Stacked Layers',
        detail:
          'Symbolizes progressive skill stacking: Core Basics (Purple) → Hands-On Labs & Projects (Orange) → Production Cloud & Architecture (Blue).',
      },
      {
        label: 'Element 02',
        title: 'Graduation Cap Topped on the Stack',
        detail:
          'Represents structured coaching, mentor-led rigor, and job readiness—signaling that hands-on engineering rests on disciplined learning.',
      },
      {
        label: 'Element 03',
        title: 'Two-Tone Wordmark: "stack" + "upgrade"',
        detail:
          'Bold solid "stack" anchors durable engineering fundamentals, while the blended "upgrade" conveys seamless transition to higher roles.',
      },
      {
        label: 'Element 04',
        title: 'Upward Orange Arrow Spark',
        detail:
          'Positioned above the "d/e" to signify continuous upward momentum—landing better jobs, higher packages, and future-proof skills.',
      },
    ],
  },
  {
    pageNumber: 5,
    kicker: '05 · Logo Color Psychology',
    title: 'What Each Color in the StackUpgrade Logo Indicates',
    subtitle:
      'Our three signature logo hues plus white negative space are deliberately chosen to balance engineering trust with energetic career growth.',
    layout: 'logo-colors',
    theme: 'light',
    imageUrl: '/assets/stackupgrade-logo.png',
    imageAlt: 'StackUpgrade logo displaying cobalt blue, violet purple, and vibrant orange palette',
    secondaryImageUrl: '/src/assets/images/course_cloud_lab_1796195800733.jpg',
    secondaryImageAlt: 'Cloud lab engineering terminal view',
    highlights: [
      {
        label: 'Visual Balance',
        title: 'Stability Meets Forward Energy',
        detail:
          'Blue & Purple establish technical depth and mastery, while Orange injects urgency, hands-on practice, and upward ambition.',
      },
    ],
    colorTokens: [
      {
        name: 'Royal Cobalt Blue',
        hex: '#1D4ED8',
        partUsed: 'Graduation cap, top layer & "stack"',
        indicates:
          'Indicates technical depth, cloud reliability, engineering logic, and trust earned through clear fundamentals.',
        textLight: true,
      },
      {
        name: 'Royal Violet Purple',
        hex: '#6D28D9',
        partUsed: 'Bottom foundation layer & "up" gradient',
        indicates:
          'Indicates architectural vision, wisdom, and transforming beginners or non-IT professionals into skilled engineers.',
        textLight: true,
      },
      {
        name: 'Growth Spark Orange',
        hex: '#EA580C',
        partUsed: 'Middle layer, cap tassel, "de" & upward arrow',
        indicates:
          'Indicates energy, hands-on project momentum, creative drive, and measurable breakthrough into better jobs.',
        textLight: true,
      },
      {
        name: 'Pure Crisp White',
        hex: '#FFFFFF',
        partUsed: 'Clean negative space around the mark',
        indicates:
          'Indicates clarity of instruction—diagram-driven explanations with zero noise, clutter, or guesswork.',
        textLight: false,
      },
    ],
  },
  {
    pageNumber: 6,
    kicker: '06 · Website UI Color Language',
    title: 'How Our Website Colors Guide Every Visitor',
    subtitle:
      'Across the StackUpgrade site, we follow a 60-30-10 color hierarchy so students immediately know where to read, compare, and take action.',
    layout: 'site-colors',
    theme: 'light',
    imageUrl: '/src/assets/images/hyderabad_tech_hub_1796195800660.jpg',
    imageAlt: 'Modern Hyderabad technology hub campus representing enterprise cloud standards',
    highlights: [
      {
        label: '60 · 30 · 10 Rule',
        title: 'Readable Canvas, Structured Cards, Intentional Action',
        detail:
          'White/Slate keeps syllabi scannable, Navy commands enterprise credibility, Teal triggers every Enquire/Callback CTA, and Amber proves outcomes.',
      },
    ],
    colorTokens: [
      {
        name: 'Midnight Navy',
        hex: '#0B1528',
        partUsed: 'Hero stage, dark artwork banners & headings',
        indicates:
          'Indicates enterprise seriousness, focused coding depth, and high-contrast authority across desktop and mobile.',
        textLight: true,
      },
      {
        name: 'Emerald Teal',
        hex: '#0F766E',
        partUsed: 'Primary CTAs, active tabs & 24/7 support buttons',
        indicates:
          'Indicates constructive progress, trustworthy guidance, and the clearest next action on every page.',
        textLight: true,
      },
      {
        name: 'Amber Gold',
        hex: '#F59E0B',
        partUsed: '"2,000+ Placed" callouts, 5-star ratings & accents',
        indicates:
          'Indicates verified student achievement, 5.0-star satisfaction, and milestone outcomes.',
        textLight: false,
      },
      {
        name: 'Ice Slate Surface',
        hex: '#F7F9FC',
        partUsed: 'Section canvases, cards & form fields',
        indicates:
          'Indicates calm visual breathing room so complex module syllabi and schedules stay effortless to read.',
        textLight: false,
      },
    ],
  },
  {
    pageNumber: 7,
    kicker: '07 · Delivery & Corporate Upskilling',
    title: 'Real-Time Enterprise Labs & The Hyderabad Advantage',
    subtitle:
      'Rooted in Hyderabad—home to AWS ap-south-2 and major global engineering centers—we train both individuals and corporate teams.',
    layout: 'delivery',
    theme: 'dark',
    imageUrl: '/src/assets/images/corporate_workshop_1796195799911.jpg',
    imageAlt: 'Enterprise engineering team collaborating during a StackUpgrade workshop',
    secondaryImageUrl: '/src/assets/images/hyderabad_tech_hub_1796195800660.jpg',
    secondaryImageAlt: 'Hyderabad technology campus at golden hour',
    highlights: [
      {
        label: 'AWS ap-south-2 Ready',
        title: 'Multi-AZ Architecture Labs',
        detail:
          'Projects reflect real India enterprise deployments across 3 Availability Zones and multi-cloud resilience patterns.',
      },
      {
        label: 'Corporate Training',
        title: 'Tailored to Engineering Teams',
        detail:
          'Custom virtual sprints in AWS/Azure/GCP DevOps, Data Engineering, Linux, and Cisco Infrastructure for upskilling employees.',
      },
      {
        label: 'Diagram-First',
        title: 'Clear Concept Visualization',
        detail:
          'Inspectable architecture diagrams before coding ensure every student understands the "why" behind each command.',
      },
    ],
  },
  {
    pageNumber: 8,
    kicker: '08 · Proof & Next Step',
    title: 'Verified Student Outcomes & How to Get Started',
    subtitle:
      'With a 5.0 / 5.0 verified rating across Cloud, Data Engineering, Networking, and Linux cohorts, StackUpgrade guides learners all the way to offer day.',
    layout: 'outcomes',
    theme: 'light',
    imageUrl: '/src/assets/images/career_interview_coaching_1796215023624.jpg',
    imageAlt: 'Mentor and engineer conducting a mock interview and architecture review',
    secondaryImageUrl: '/assets/stackupgrade-logo.png',
    secondaryImageAlt: 'StackUpgrade logo',
    highlights: [
      {
        label: '5.0 / 5.0 Student Voices',
        title: 'Akshay Reddy · AWS DevOps',
        detail: '"Rock solid basics and expert level explanation with diagrams."',
      },
      {
        label: 'Non-IT Career Switch',
        title: 'Rupak Nayak · Linux Administration',
        detail: '"Excellent teaching style — best institute to gain Linux and networking knowledge."',
      },
      {
        label: 'Data & Multi-Cloud',
        title: 'Nidhi Ashtikar & Shankar Patil',
        detail: '"All concepts made crystal clear across AWS Data Engineering & Azure DevOps."',
      },
    ],
    stats: [
      { value: '+91 90528 16385', label: 'Phone / WhatsApp Admissions' },
      { value: 'stackupgrade@gmail.com', label: 'Email Support & Corporate' },
      { value: 'Hyderabad, India', label: 'Online Live Weekday & Weekend Batches' },
    ],
  },
];
