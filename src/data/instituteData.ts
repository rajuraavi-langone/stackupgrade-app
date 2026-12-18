export type CourseCategory = 'cloud-devops' | 'data-engineering' | 'ai-fullstack' | 'networking-linux';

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
  highlightFocus?: string;
  quote: string;
}

export interface HyderabadCenter {
  id: string;
  name: string;
  role: string;
  areaNote: string;
}

export interface CityBranch {
  id: string;
  city: string;
  tag: string;
  addressNote: string;
  highlights: string[];
  subBranches?: HyderabadCenter[];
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
  location: 'Hyderabad (HQ) · Mumbai · Bengaluru · Chennai · Pune',
  headquarters: 'Miyapur (Corporate Office), Hyderabad',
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
      {
        title: 'Industry-Approved Syllabi',
        subtitle: 'Multi-Cloud DevOps, SRE, FinOps, KubOps, AI/Gen-AI, Data, Fullstack & Cisco',
      },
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
    slug: 'aws-devops',
    shortName: 'AWS DevOps',
    title: 'AWS DevOps',
    vendorLabel: 'Amazon Web Services',
    domainSubtitle: 'Cloud & CI/CD',
    category: 'cloud-devops',
    duration: '10 Weeks · Live Online',
    level: 'Beginner to Production DevOps',
    tagline: 'Master AWS infrastructure automation, CI/CD pipelines, Docker, Kubernetes (EKS), and Terraform.',
    overview:
      'Build scalable, automated cloud infrastructure on AWS using VPC networking, IAM security, Terraform, Jenkins/CodePipeline, Docker, EKS Kubernetes, and CloudWatch monitoring.',
    highlights: [
      'Trained by Industry Experts',
      'Real Time Projects & Interviews',
      '24/7 Support & Job Assistance',
    ],
    tools: ['AWS EC2, VPC & IAM', 'Terraform & CloudFormation', 'Docker & Amazon EKS', 'Jenkins & CodePipeline', 'Ansible', 'Prometheus & CloudWatch'],
    liveProject: {
      title: 'Zero-Downtime Microservices CI/CD Pipeline on AWS EKS',
      partnerContext: 'Multi-AZ AWS production setup modeled on ap-south-2 architecture',
      deliverable: 'Automated Terraform provisioning, container builds, Blue/Green EKS rollout & alerts',
    },
    curriculum: [
      {
        id: 'awsd-m1',
        title: '01. AWS Cloud Foundations, IAM & VPC Networking',
        duration: 'Weeks 1–3',
        topics: [
          'EC2, EBS, S3, Auto Scaling, Application Load Balancers & Route 53',
          'Custom VPC subnets, NAT Gateways, Security Groups & IAM roles',
        ],
      },
      {
        id: 'awsd-m2',
        title: '02. Git Workflows, Jenkins & AWS CodePipeline',
        duration: 'Weeks 4–5',
        topics: [
          'Git branching, webhook triggers & Jenkins declarative pipelines',
          'AWS CodeBuild, CodeDeploy & automated artifact management',
        ],
      },
      {
        id: 'awsd-m3',
        title: '03. Docker Containers, Amazon EKS & Terraform IaC',
        duration: 'Weeks 6–8',
        topics: [
          'Docker multi-stage builds, Amazon ECR & Kubernetes deployments on EKS',
          'Terraform modules, remote state in S3 & Ansible configuration',
        ],
      },
      {
        id: 'awsd-m4',
        title: '04. Observability, Partner Project & Interview Prep',
        duration: 'Weeks 9–10',
        topics: [
          'CloudWatch metrics, Prometheus, Grafana & centralized log alerts',
          'Live AWS DevOps capstone & SRE mock interviews',
        ],
      },
    ],
    batches: [
      { id: 'awsd-wd', track: 'Weekday Morning Batch', days: 'Mon – Fri', timing: '7:30 AM – 9:00 AM IST', startDate: 'Next Monday', seatsRemaining: 6 },
      { id: 'awsd-we', track: 'Weekend Intensive Batch', days: 'Sat – Sun', timing: '10:00 AM – 1:00 PM IST', startDate: 'This Saturday', seatsRemaining: 4 },
    ],
  },
  {
    slug: 'azure-devops',
    shortName: 'Azure DevOps',
    title: 'Azure DevOps',
    vendorLabel: 'Microsoft Azure',
    domainSubtitle: 'Cloud & Pipelines',
    category: 'cloud-devops',
    duration: '10 Weeks · Live Online',
    level: 'AZ-104 & AZ-400 Aligned',
    tagline: 'Design automated Azure Pipelines, AKS clusters, Bicep/Terraform IaC, and enterprise cloud deployments.',
    overview:
      'Architect and automate Microsoft Azure workloads across Entra ID, Virtual Networks, Azure Repos, multi-stage YAML pipelines, Azure Kubernetes Service (AKS), and Key Vault governance.',
    highlights: [
      'Trained by Industry Experts',
      'Real Time Projects & Interviews',
      '24/7 Support & Job Assistance',
    ],
    tools: ['Azure Entra ID & VNets', 'Azure Repos & Boards', 'Azure YAML Pipelines', 'AKS & ACR', 'Terraform & Bicep', 'Azure Monitor'],
    liveProject: {
      title: 'Enterprise Multi-Environment Release Pipeline on Azure AKS',
      partnerContext: 'Hub-and-spoke Azure cloud network with automated Dev/Stage/Prod gates',
      deliverable: 'Bicep/Terraform provisioning, Key Vault secret injection, AKS rollout & Log Analytics',
    },
    curriculum: [
      {
        id: 'azd-m1',
        title: '01. Azure Infrastructure, Entra ID & Virtual Networking',
        duration: 'Weeks 1–3',
        topics: [
          'Resource groups, RBAC, Azure Policy & Microsoft Entra ID security',
          'VNets, peering, NSGs, Load Balancers & App Services',
        ],
      },
      {
        id: 'azd-m2',
        title: '02. Azure Repos, Boards & Multi-Stage YAML Pipelines',
        duration: 'Weeks 4–5',
        topics: [
          'Pull request branch policies, build agents & artifact feeds',
          'YAML CI/CD stages, approval gates & Key Vault variable groups',
        ],
      },
      {
        id: 'azd-m3',
        title: '03. Containers, AKS & Infrastructure as Code',
        duration: 'Weeks 6–8',
        topics: [
          'Azure Container Registry (ACR), AKS clusters, Helm & Ingress',
          'Deploying repeatable infrastructure using Terraform and Bicep',
        ],
      },
      {
        id: 'azd-m4',
        title: '04. Azure Monitor, Partner Capstone & AZ-400 Prep',
        duration: 'Weeks 9–10',
        topics: [
          'Log Analytics, Application Insights & cost optimization alerts',
          'Real-time Azure DevOps capstone & technical interview drills',
        ],
      },
    ],
    batches: [
      { id: 'azd-wd', track: 'Weekday Evening Batch', days: 'Mon – Fri', timing: '7:00 PM – 8:30 PM IST', startDate: 'Next Monday', seatsRemaining: 6 },
      { id: 'azd-we', track: 'Weekend Live Batch', days: 'Sat – Sun', timing: '10:00 AM – 1:00 PM IST', startDate: 'This Saturday', seatsRemaining: 5 },
    ],
  },
  {
    slug: 'gcp-devops',
    shortName: 'GCP DevOps',
    title: 'GCP DevOps',
    vendorLabel: 'Google Cloud Platform',
    domainSubtitle: 'Cloud & GKE SRE',
    category: 'cloud-devops',
    duration: '8 Weeks · Live Online',
    level: 'Cloud Engineer to GKE DevOps',
    tagline: 'Build automated delivery pipelines on Google Cloud using GKE, Cloud Build, Terraform, and Cloud Operations.',
    overview:
      'Gain hands-on mastery over Google Cloud Platform infrastructure, VPC networking, IAM service accounts, Cloud Build CI/CD, Google Kubernetes Engine (GKE), and SRE observability.',
    highlights: [
      'Trained by Industry Experts',
      'Real Time Projects & Interviews',
      '24/7 Support & Job Assistance',
    ],
    tools: ['Compute Engine & VPC', 'IAM & Service Accounts', 'Cloud Build & Artifact Registry', 'Google Kubernetes Engine', 'Terraform on GCP', 'Cloud Monitoring'],
    liveProject: {
      title: 'Automated Multi-Region Microservices Deployment on GKE',
      partnerContext: 'Production GCP CI/CD flow with Cloud Build and workload identity',
      deliverable: 'Terraform-managed GKE cluster, Artifact Registry images & Cloud Monitoring SLO dashboards',
    },
    curriculum: [
      {
        id: 'gcpd-m1',
        title: '01. GCP Core Infrastructure, IAM & Shared VPC',
        duration: 'Weeks 1–2',
        topics: [
          'GCP projects, IAM roles, service accounts & Compute Engine VMs',
          'VPC networks, Cloud Load Balancing & Cloud DNS architecture',
        ],
      },
      {
        id: 'gcpd-m2',
        title: '02. Cloud Build, Artifact Registry & GitOps',
        duration: 'Weeks 3–4',
        topics: [
          'Automated Cloud Build triggers, container scanning & Artifact Registry',
          'Cloud Run deployments & zero-downtime rollout strategies',
        ],
      },
      {
        id: 'gcpd-m3',
        title: '03. Google Kubernetes Engine (GKE) & Terraform',
        duration: 'Weeks 5–6',
        topics: [
          'GKE Autopilot & Standard clusters, autoscaling & Ingress',
          'Terraform provisioning across GCP environments',
        ],
      },
      {
        id: 'gcpd-m4',
        title: '04. Cloud Operations, SRE Labs & Interview Prep',
        duration: 'Weeks 7–8',
        topics: [
          'Cloud Logging, Cloud Monitoring alerts & error budget tracking',
          'Partner capstone defense & GCP DevOps mock interviews',
        ],
      },
    ],
    batches: [
      { id: 'gcpd-wd', track: 'Weekday Evening Batch', days: 'Mon – Fri', timing: '8:00 PM – 9:30 PM IST', startDate: 'Next Monday', seatsRemaining: 5 },
      { id: 'gcpd-we', track: 'Weekend Cohort', days: 'Sat – Sun', timing: '2:00 PM – 5:00 PM IST', startDate: 'This Saturday', seatsRemaining: 6 },
    ],
  },
  {
    slug: 'aws-data-eng',
    shortName: 'AWS Data Eng',
    title: 'AWS Data Engineering',
    vendorLabel: 'Amazon Web Services',
    domainSubtitle: 'Cloud Data Pipelines',
    category: 'data-engineering',
    duration: '10 Weeks · Live Online',
    level: 'SQL Foundations to Cloud Data Engineer',
    tagline: 'Design lakehouse architectures and ETL pipelines using S3, Glue, PySpark, EMR, Kinesis, and Redshift.',
    overview:
      'Build scalable batch and streaming data pipelines on AWS—covering Python/SQL data modeling, S3 data lakes, AWS Glue ETL, Apache Spark on EMR, Kinesis streams, Athena, and Redshift.',
    highlights: [
      'Trained by Industry Experts',
      'Real Time Projects & Interviews',
      '24/7 Support & Job Assistance',
    ],
    tools: ['Amazon S3 & Lake Formation', 'AWS Glue & PySpark', 'Amazon Redshift', 'Amazon Athena', 'Kinesis & Kafka', 'Step Functions & Airflow'],
    liveProject: {
      title: 'Serverless E-Commerce Lakehouse & Real-Time Clickstream Pipeline',
      partnerContext: 'End-to-end AWS medallion architecture (Bronze, Silver, Gold layers)',
      deliverable: 'Kinesis ingestion, Glue PySpark transformations, Redshift warehouse & Athena analytics',
    },
    curriculum: [
      {
        id: 'awsde-m1',
        title: '01. SQL Mastery, Python for Data & AWS S3 Data Lakes',
        duration: 'Weeks 1–2',
        topics: [
          'Window functions, dimensional modeling & Python data processing',
          'S3 partitioning, Parquet/Iceberg formats & Lake Formation governance',
        ],
      },
      {
        id: 'awsde-m2',
        title: '02. Apache Spark, AWS Glue & EMR Processing',
        duration: 'Weeks 3–5',
        topics: [
          'PySpark DataFrames, joins, shuffle optimization & Glue Crawlers',
          'Running distributed batch jobs on AWS Glue and Amazon EMR',
        ],
      },
      {
        id: 'awsde-m3',
        title: '03. Real-Time Streaming & Cloud Warehousing',
        duration: 'Weeks 6–8',
        topics: [
          'Amazon Kinesis Data Streams, Firehose & event-driven ingestion',
          'Amazon Redshift distribution keys, Spectrum & Athena querying',
        ],
      },
      {
        id: 'awsde-m4',
        title: '04. Orchestration, Partner Project & Interview Drills',
        duration: 'Weeks 9–10',
        topics: [
          'AWS Step Functions, MWAA (Airflow) & pipeline monitoring',
          'Live partner lakehouse project & AWS Data Engineer mock rounds',
        ],
      },
    ],
    batches: [
      { id: 'awsde-wd', track: 'Weekday Morning Batch', days: 'Mon – Fri', timing: '8:00 AM – 9:30 AM IST', startDate: 'Next Monday', seatsRemaining: 5 },
      { id: 'awsde-we', track: 'Weekend Live Batch', days: 'Sat – Sun', timing: '9:30 AM – 12:30 PM IST', startDate: 'This Saturday', seatsRemaining: 4 },
    ],
  },
  {
    slug: 'azure-data-eng',
    shortName: 'Azure Data Eng',
    title: 'Azure Data Engineering',
    vendorLabel: 'Microsoft Azure',
    domainSubtitle: 'Databricks & Synapse',
    category: 'data-engineering',
    duration: '10 Weeks · Live Online',
    level: 'DP-203 & Fabric Aligned',
    tagline: 'Engineer enterprise data solutions with Azure Data Factory, ADLS Gen2, Azure Databricks, and Synapse.',
    overview:
      'Master modern Microsoft Azure data engineering—building automated pipelines in Azure Data Factory, Delta Lake transformations in Azure Databricks with PySpark, and analytics in Synapse.',
    highlights: [
      'Trained by Industry Experts',
      'Real Time Projects & Interviews',
      '24/7 Support & Job Assistance',
    ],
    tools: ['ADLS Gen2', 'Azure Data Factory', 'Azure Databricks', 'PySpark & Delta Lake', 'Azure Synapse Analytics', 'Azure SQL & Event Hubs'],
    liveProject: {
      title: 'Enterprise Medallion Delta Lakehouse on Azure Databricks',
      partnerContext: 'Automated multi-source ingestion orchestrated by Azure Data Factory',
      deliverable: 'ADF pipelines, Databricks Delta Live Tables, Synapse views & CI/CD deployment',
    },
    curriculum: [
      {
        id: 'azde-m1',
        title: '01. ADLS Gen2, SQL Modeling & Azure Data Factory',
        duration: 'Weeks 1–3',
        topics: [
          'Azure Storage hierarchies, RBAC, Managed Identities & Key Vault',
          'ADF linked services, datasets, copy activities & parameterized triggers',
        ],
      },
      {
        id: 'azde-m2',
        title: '02. Azure Databricks, PySpark & Delta Lake',
        duration: 'Weeks 4–6',
        topics: [
          'Spark architecture, PySpark transformations & UDF optimization',
          'Delta Lake ACID transactions, time travel, MERGE & medallion layers',
        ],
      },
      {
        id: 'azde-m3',
        title: '03. Azure Synapse Analytics & Real-Time Streaming',
        duration: 'Weeks 7–8',
        topics: [
          'Synapse serverless & dedicated SQL pools, partitioning & indexing',
          'Azure Event Hubs & Spark Structured Streaming workflows',
        ],
      },
      {
        id: 'azde-m4',
        title: '04. Pipeline CI/CD, Partner Project & DP-203 Prep',
        duration: 'Weeks 9–10',
        topics: [
          'Azure DevOps Git integration for ADF & Databricks notebooks',
          'Capstone architecture walkthrough & Azure Data Engineer interviews',
        ],
      },
    ],
    batches: [
      { id: 'azde-wd', track: 'Weekday Evening Batch', days: 'Mon – Fri', timing: '7:30 PM – 9:00 PM IST', startDate: 'Next Monday', seatsRemaining: 6 },
      { id: 'azde-we', track: 'Weekend Track', days: 'Sat – Sun', timing: '11:00 AM – 2:00 PM IST', startDate: 'This Saturday', seatsRemaining: 5 },
    ],
  },
  {
    slug: 'gcp-data-eng',
    shortName: 'GCP Data Eng',
    title: 'GCP Data Engineering',
    vendorLabel: 'Google Cloud Platform',
    domainSubtitle: 'BigQuery & Dataflow',
    category: 'data-engineering',
    duration: '8 Weeks · Live Online',
    level: 'SQL/Python to GCP Data Engineer',
    tagline: 'Build high-scale analytics pipelines with BigQuery, Cloud Dataflow, Dataproc, Pub/Sub, and Cloud Composer.',
    overview:
      'Learn Google Cloud data engineering end to end—storing raw feeds in Cloud Storage, streaming with Pub/Sub and Dataflow, running Spark on Dataproc, orchestrating via Composer, and modeling in BigQuery.',
    highlights: [
      'Trained by Industry Experts',
      'Real Time Projects & Interviews',
      '24/7 Support & Job Assistance',
    ],
    tools: ['Google BigQuery', 'Cloud Pub/Sub', 'Cloud Dataflow', 'Cloud Dataproc', 'Cloud Composer (Airflow)', 'Cloud Storage & dbt'],
    liveProject: {
      title: 'Real-Time Streaming Analytics Warehouse on BigQuery & Dataflow',
      partnerContext: 'Event ingestion from Pub/Sub through Apache Beam / Dataflow into BigQuery',
      deliverable: 'Automated Composer DAGs, partitioned BigQuery marts & cost-optimized SQL models',
    },
    curriculum: [
      {
        id: 'gcpde-m1',
        title: '01. Cloud Storage, Data Modeling & BigQuery Fundamentals',
        duration: 'Weeks 1–2',
        topics: [
          'BigQuery architecture, partitioning, clustering & nested/repeated fields',
          'Data ingestion pipelines from Cloud Storage & external tables',
        ],
      },
      {
        id: 'gcpde-m2',
        title: '02. Streaming With Pub/Sub & Cloud Dataflow',
        duration: 'Weeks 3–4',
        topics: [
          'Pub/Sub topics, subscriptions & dead-letter handling',
          'Apache Beam / Dataflow batch and streaming pipelines',
        ],
      },
      {
        id: 'gcpde-m3',
        title: '03. Spark on Dataproc & Cloud Composer Orchestration',
        duration: 'Weeks 5–6',
        topics: [
          'Managed Hadoop/Spark clusters on Dataproc & PySpark jobs',
          'Building production Airflow DAGs in Cloud Composer',
        ],
      },
      {
        id: 'gcpde-m4',
        title: '04. Governance, Partner Capstone & Certification Prep',
        duration: 'Weeks 7–8',
        topics: [
          'IAM data governance, Dataplex lineage & BigQuery cost controls',
          'Partner data capstone review & GCP Data Engineer mock interviews',
        ],
      },
    ],
    batches: [
      { id: 'gcpde-wd', track: 'Weekday Morning Batch', days: 'Mon – Fri', timing: '7:30 AM – 9:00 AM IST', startDate: 'Next Monday', seatsRemaining: 6 },
      { id: 'gcpde-we', track: 'Weekend Batch', days: 'Sat – Sun', timing: '10:30 AM – 1:30 PM IST', startDate: 'This Saturday', seatsRemaining: 5 },
    ],
  },
  {
    slug: 'ccna',
    shortName: 'CCNA',
    title: 'CCNA',
    vendorLabel: 'Cisco Networking',
    domainSubtitle: 'Routing & Switching',
    category: 'networking-linux',
    duration: '8 Weeks · Live Online',
    level: '200-301 Certification Aligned',
    tagline: 'Master IP subnetting, VLANs, OSPF routing, ACL security, and enterprise network automation.',
    overview:
      'Build rock-solid Cisco networking fundamentals with live Packet Tracer and GNS3/EVE-NG labs covering OSI layers, IPv4/IPv6 subnetting, switching, routing protocols, WANs, and wireless security.',
    highlights: [
      'Trained by Industry Experts',
      'Real Time Projects & Interviews',
      '24/7 Support & Job Assistance',
    ],
    tools: ['Cisco IOS CLI', 'Packet Tracer & EVE-NG', 'IPv4 / IPv6 Subnetting', 'VLANs, STP & EtherChannel', 'OSPF & Static Routing', 'ACLs, NAT & DHCP'],
    liveProject: {
      title: 'Multi-Branch Enterprise Campus Network Design & Failover Lab',
      partnerContext: 'Redundant Core/Distribution/Access Cisco topology with OSPF and NAT',
      deliverable: 'Segmented VLAN architecture, inter-VLAN routing, ACL policies & WAN failover',
    },
    curriculum: [
      {
        id: 'ccna-m1',
        title: '01. Network Fundamentals & IPv4/IPv6 Subnetting',
        duration: 'Weeks 1–2',
        topics: [
          'OSI & TCP/IP models, Ethernet cabling, switches & router hardware',
          'VLSM subnetting, IPv6 addressing & ICMP/ARP diagnostics',
        ],
      },
      {
        id: 'ccna-m2',
        title: '02. Switching, VLANs & Spanning Tree Protocol',
        duration: 'Weeks 3–4',
        topics: [
          '802.1Q trunking, DTP, VTP, EtherChannel & Rapid PVST+',
          'Router-on-a-stick and Layer 3 switch inter-VLAN routing',
        ],
      },
      {
        id: 'ccna-m3',
        title: '03. IP Routing, OSPF & Network Services',
        duration: 'Weeks 5–6',
        topics: [
          'Static routing, floating routes & single-area OSPFv2 configuration',
          'DHCP, DNS, NTP, Syslog, SNMP & NAT/PAT translation',
        ],
      },
      {
        id: 'ccna-m4',
        title: '04. Network Security, Automation & 200-301 Exam Prep',
        duration: 'Weeks 7–8',
        topics: [
          'Standard & Extended ACLs, Port Security, DHCP Snooping & VPN concepts',
          'REST APIs, JSON basics & CCNA 200-301 lab mock interviews',
        ],
      },
    ],
    batches: [
      { id: 'ccna-wd', track: 'Weekday Morning Batch', days: 'Mon – Fri', timing: '8:00 AM – 9:30 AM IST', startDate: 'Next Monday', seatsRemaining: 7 },
      { id: 'ccna-we', track: 'Weekend Intensive Batch', days: 'Sat – Sun', timing: '10:00 AM – 1:00 PM IST', startDate: 'This Saturday', seatsRemaining: 5 },
    ],
  },
  {
    slug: 'ccnp',
    shortName: 'CCNP',
    title: 'CCNP',
    vendorLabel: 'Cisco Enterprise',
    domainSubtitle: 'ENCOR & ENARSI',
    category: 'networking-linux',
    duration: '10 Weeks · Live Online',
    level: 'Advanced Enterprise Networking',
    tagline: 'Advance into enterprise BGP, multi-area OSPF, EIGRP, MPLS, SD-Access, and network troubleshooting.',
    overview:
      'Designed for network engineers moving into senior infrastructure roles—covering Cisco CCNP Enterprise (ENCOR & ENARSI) advanced routing, BGP peering, redundancy protocols, VPNs, and automation.',
    highlights: [
      'Trained by Industry Experts',
      'Real Time Projects & Interviews',
      '24/7 Support & Job Assistance',
    ],
    tools: ['Multi-Area OSPF & EIGRP', 'BGP (iBGP & eBGP)', 'HSRP, VRRP & GLBP', 'DMVPN, IPsec & MPLS', 'EVE-NG Enterprise Labs', 'Python & Netmiko'],
    liveProject: {
      title: 'Dual-ISP Enterprise WAN With BGP Multi-Homing & MPLS Core',
      partnerContext: 'Large enterprise multi-site routing backbone simulated in EVE-NG',
      deliverable: 'Route redistribution, BGP path manipulation, HSRP gateway failover & IPsec tunnels',
    },
    curriculum: [
      {
        id: 'ccnp-m1',
        title: '01. Enterprise Switching, MST & High Availability',
        duration: 'Weeks 1–2',
        topics: [
          'MST, RSTP tuning, StackWise & Layer 2 security hardening',
          'First-hop redundancy protocols: HSRP, VRRP & GLBP failover',
        ],
      },
      {
        id: 'ccnp-m2',
        title: '02. Advanced IGP: Multi-Area OSPF & Named EIGRP',
        duration: 'Weeks 3–5',
        topics: [
          'OSPF LSA types, stub/NSSA areas, summarization & virtual links',
          'EIGRP metrics, route filtering, prefix lists & route-maps',
        ],
      },
      {
        id: 'ccnp-m3',
        title: '03. Border Gateway Protocol (BGP) & Enterprise VPNs',
        duration: 'Weeks 6–8',
        topics: [
          'iBGP/eBGP peering, path attributes (Local Pref, AS-Path, MED) & communities',
          'GRE, IPsec site-to-site VPNs, DMVPN & MPLS L3VPN concepts',
        ],
      },
      {
        id: 'ccnp-m4',
        title: '04. Network Troubleshooting, Automation & ENCOR/ENARSI Prep',
        duration: 'Weeks 9–10',
        topics: [
          'Control-plane debugging, NetFlow, SD-WAN overview & Python Netmiko',
          'Ticket-based enterprise troubleshooting labs & L2/L3 interviews',
        ],
      },
    ],
    batches: [
      { id: 'ccnp-wd', track: 'Weekday Evening Batch', days: 'Mon – Fri', timing: '8:30 PM – 10:00 PM IST', startDate: 'Next Monday', seatsRemaining: 5 },
      { id: 'ccnp-we', track: 'Weekend Live Batch', days: 'Sat – Sun', timing: '9:00 AM – 12:00 PM IST', startDate: 'This Saturday', seatsRemaining: 4 },
    ],
  },
  {
    slug: 'hardware-networking',
    shortName: 'Hardware & Networking',
    title: 'Hardware & Networking',
    vendorLabel: 'IT Infrastructure',
    domainSubtitle: 'Systems & LAN/WAN',
    category: 'networking-linux',
    duration: '8 Weeks · Live Online',
    level: 'Zero to IT Support & Desktop Engineer',
    tagline: 'Build job-ready expertise in PC hardware assembly, OS troubleshooting, LAN cabling, and Windows Server basics.',
    overview:
      'Start an IT infrastructure career from scratch—learning motherboard diagnostics, BIOS/UEFI setup, OS installation, structured LAN cabling, router/switch setup, Active Directory basics, and IT helpdesk workflows.',
    highlights: [
      'Trained by Industry Experts',
      'Real Time Projects & Interviews',
      '24/7 Support & Job Assistance',
    ],
    tools: ['PC Assembly & Diagnostics', 'BIOS / UEFI & Storage', 'LAN Cabling & Crimping', 'Wi-Fi & Router Setup', 'Windows 11 & Server AD', 'IT Ticketing & Troubleshooting'],
    liveProject: {
      title: 'Small-Office IT Infrastructure, Domain & Structured LAN Rollout',
      partnerContext: 'End-to-end workstation imaging, router setup & printer/file server sharing',
      deliverable: 'IP addressing plan, Active Directory user policies, backup schedule & troubleshooting log',
    },
    curriculum: [
      {
        id: 'hn-m1',
        title: '01. Computer Hardware Architecture & Diagnostics',
        duration: 'Weeks 1–2',
        topics: [
          'CPUs, RAM, motherboards, NVMe/SSD storage, SMPS & thermal checks',
          'PC assembly, POST beep diagnostics, BIOS/UEFI & firmware updates',
        ],
      },
      {
        id: 'hn-m2',
        title: '02. Operating Systems, Drivers & Endpoint Security',
        duration: 'Weeks 3–4',
        topics: [
          'Disk partitioning (MBR/GPT), Windows/Linux dual-boot & OS recovery',
          'Device drivers, backup imaging, patch management & malware defense',
        ],
      },
      {
        id: 'hn-m3',
        title: '03. LAN Cabling, IP Addressing & Router Configuration',
        duration: 'Weeks 5–6',
        topics: [
          'Cat6 crimping (T568A/B), switches, patch panels & Wi-Fi security',
          'TCP/IP configuration, ping/tracert diagnostics, DHCP & DNS setup',
        ],
      },
      {
        id: 'hn-m4',
        title: '04. Windows Server Basics, Helpdesk SLA & Interview Prep',
        duration: 'Weeks 7–8',
        topics: [
          'Active Directory users/groups, shared printers & remote desktop tools',
          'Real-time L1/L2 support ticket simulations & mock interviews',
        ],
      },
    ],
    batches: [
      { id: 'hn-wd', track: 'Weekday Morning Batch', days: 'Mon – Fri', timing: '9:30 AM – 11:00 AM IST', startDate: 'Next Monday', seatsRemaining: 8 },
      { id: 'hn-we', track: 'Weekend Batch', days: 'Sat – Sun', timing: '2:00 PM – 5:00 PM IST', startDate: 'This Saturday', seatsRemaining: 6 },
    ],
  },
  {
    slug: 'linux-administration',
    shortName: 'Linux Admin',
    title: 'Linux Administration',
    vendorLabel: 'Enterprise Linux',
    domainSubtitle: 'RHEL & Shell Ops',
    category: 'networking-linux',
    duration: '8 Weeks · Live Online',
    level: 'Beginner to RHCSA System Admin',
    tagline: 'Master Linux file systems, LVM storage, systemd services, SELinux security, and Bash shell scripting.',
    overview:
      'Gain complete command-line confidence for cloud, DevOps, and sysadmin roles—managing RHEL/Ubuntu servers, user permissions, LVM disks, networking, firewalls, cron jobs, and shell automation.',
    highlights: [
      'Trained by Industry Experts',
      'Real Time Projects & Interviews',
      '24/7 Support & Job Assistance',
    ],
    tools: ['RHEL / Ubuntu CLI', 'Users, ACLs & sudo', 'LVM & File Systems', 'systemd & journalctl', 'SSH, firewalld & SELinux', 'Bash Shell Scripting'],
    liveProject: {
      title: 'Hardened Production Linux Web & Database Server Deployment',
      partnerContext: 'Automated RHEL server setup with LVM storage, firewall rules & backup scripts',
      deliverable: 'Custom Bash provisioning scripts, SSH key hardening, systemd units & log rotation',
    },
    curriculum: [
      {
        id: 'lin-m1',
        title: '01. Linux File System, Permissions & Text Processing',
        duration: 'Weeks 1–2',
        topics: [
          'FHS directory tree, vim editor, grep/awk/sed & I/O redirection',
          'Users, groups, chmod/chown, sticky bit, SUID/SGID & POSIX ACLs',
        ],
      },
      {
        id: 'lin-m2',
        title: '02. Package Management, Storage & LVM Administration',
        duration: 'Weeks 3–4',
        topics: [
          'RPM, DNF/YUM, APT repositories & process monitoring (top, ps, kill)',
          'Disk partitioning, XFS/ext4, fstab mounts, swap & LVM resizing',
        ],
      },
      {
        id: 'lin-m3',
        title: '03. Systemd Services, Networking & Security Hardening',
        duration: 'Weeks 5–6',
        topics: [
          'systemd unit files, boot troubleshooting & journalctl log analysis',
          'nmcli networking, OpenSSH hardening, firewalld & SELinux contexts',
        ],
      },
      {
        id: 'lin-m4',
        title: '04. Bash Shell Scripting, Cron Automation & RHCSA Prep',
        duration: 'Weeks 7–8',
        topics: [
          'Writing reusable Bash scripts, loops, conditionals & cron/at jobs',
          'Real-time server incident drills & Linux Admin mock interviews',
        ],
      },
    ],
    batches: [
      { id: 'lin-wd', track: 'Weekday Evening Batch', days: 'Mon – Fri', timing: '7:00 PM – 8:30 PM IST', startDate: 'Next Monday', seatsRemaining: 6 },
      { id: 'lin-we', track: 'Weekend Batch', days: 'Sat – Sun', timing: '10:00 AM – 1:00 PM IST', startDate: 'This Saturday', seatsRemaining: 5 },
    ],
  },
  {
    slug: 'devops-multi-cloud',
    shortName: 'Multi-Cloud DevOps',
    title: 'DevOps with Multi-Cloud',
    vendorLabel: 'AWS + Azure + GCP',
    domainSubtitle: 'Cross-Cloud CI/CD',
    category: 'cloud-devops',
    duration: '14 Weeks · Live Online',
    level: 'Multi-Cloud DevOps Engineer',
    tagline: 'Master unified CI/CD, Terraform IaC, containers, and Kubernetes operations across AWS, Azure, and GCP.',
    overview:
      'Architect portable cloud infrastructure across AWS, Microsoft Azure, and Google Cloud Platform—unifying Terraform provisioning, GitHub Actions/Jenkins pipelines, EKS/AKS/GKE orchestration, and multi-cloud observability.',
    highlights: [
      'AWS + Azure + GCP Practical Labs',
      'Real Time Multi-Cloud Projects & Interviews',
      '24/7 Support & Job Assistance',
    ],
    tools: ['AWS + Azure + GCP', 'Terraform Multi-Cloud', 'Docker & EKS / AKS / GKE', 'Jenkins & GitHub Actions', 'Ansible', 'Prometheus & Grafana'],
    liveProject: {
      title: 'Unified Multi-Cloud Kubernetes & Failover Delivery Platform',
      partnerContext: 'Cross-cloud workload deployment spanning AWS EKS, Azure AKS, and GCP GKE',
      deliverable: 'Shared Terraform IaC modules, federated GitOps CI/CD pipelines & unified dashboards',
    },
    curriculum: [
      {
        id: 'mcd-m1',
        title: '01. AWS, Azure & GCP Core Compute, IAM & Networking',
        duration: 'Weeks 1–4',
        topics: [
          'Comparing VPC/VNet/Shared VPC topologies, IAM federation & load balancing',
          'Cross-cloud secure peering, DNS failover & storage design',
        ],
      },
      {
        id: 'mcd-m2',
        title: '02. Multi-Cloud Terraform & Configuration Automation',
        duration: 'Weeks 5–7',
        topics: [
          'Provider-agnostic Terraform modules, remote state & Drift detection',
          'Ansible playbooks and Packer golden images across cloud VMs',
        ],
      },
      {
        id: 'mcd-m3',
        title: '03. Kubernetes Across EKS, AKS & GKE + CI/CD',
        duration: 'Weeks 8–11',
        topics: [
          'Managed Kubernetes deployment patterns, Helm charts & ArgoCD GitOps',
          'Automated GitHub Actions & Jenkins pipelines deploying across all 3 clouds',
        ],
      },
      {
        id: 'mcd-m4',
        title: '04. Multi-Cloud Monitoring, Capstone & Interview Prep',
        duration: 'Weeks 12–14',
        topics: [
          'Unified Prometheus/Grafana telemetry & incident response drills',
          'Live multi-cloud capstone review & senior DevOps mock interviews',
        ],
      },
    ],
    batches: [
      { id: 'mcd-wd', track: 'Weekday Evening Batch', days: 'Mon – Fri', timing: '7:30 PM – 9:00 PM IST', startDate: 'Next Monday', seatsRemaining: 5 },
      { id: 'mcd-we', track: 'Weekend Master Batch', days: 'Sat – Sun', timing: '10:00 AM – 1:00 PM IST', startDate: 'This Saturday', seatsRemaining: 4 },
    ],
  },
  {
    slug: 'power-bi',
    shortName: 'Power BI',
    title: 'Power BI',
    vendorLabel: 'Microsoft BI',
    domainSubtitle: 'BI & Data Modeling',
    category: 'data-engineering',
    duration: '8 Weeks · Live Online',
    level: 'PL-300 Data Analyst Aligned',
    tagline: 'Transform raw business datasets into interactive executive dashboards with Power Query, DAX, and Power BI Service.',
    overview:
      'Build decision-ready business intelligence reporting—covering Power Query M transformations, star-schema modeling, advanced DAX measures, row-level security, and automated workspace publishing.',
    highlights: [
      'Diagram & Picture-Driven DAX Clarity',
      'Live Executive Dashboard Projects',
      '24/7 Support & PL-300 Interview Prep',
    ],
    tools: ['Power BI Desktop', 'Power Query (M)', 'DAX Calculations', 'Star Schema Modeling', 'Power BI Service & RLS', 'SQL Server Integration'],
    liveProject: {
      title: 'Enterprise Revenue, Supply Chain & Churn Intelligence Suite',
      partnerContext: 'Multi-region sales and inventory datasets refreshed from SQL & cloud storage',
      deliverable: 'Star-schema semantic model, YoY/MoM DAX KPIs, drill-through visuals & RLS workspaces',
    },
    curriculum: [
      {
        id: 'pbi-m1',
        title: '01. Data Connectors, Power Query (M) & ETL Shaping',
        duration: 'Weeks 1–2',
        topics: [
          'Connecting Excel, SQL, SharePoint & REST sources cleanly',
          'Power Query cleansing, unpivoting, merging & parameter folding',
        ],
      },
      {
        id: 'pbi-m2',
        title: '02. Dimensional Data Modeling & Star Schema Design',
        duration: 'Weeks 3–4',
        topics: [
          'Fact and dimension tables, cardinality, cross-filter direction & date tables',
          'Optimizing VertiPaq memory footprint for large models',
        ],
      },
      {
        id: 'pbi-m3',
        title: '03. DAX Mastery, Time Intelligence & Visual Storytelling',
        duration: 'Weeks 5–6',
        topics: [
          'CALCULATE, filter context, row context, iterators & YTD/YoY growth DAX',
          'Bookmarks, drill-through pages, tooltips & executive KPI layouts',
        ],
      },
      {
        id: 'pbi-m4',
        title: '04. Power BI Service, Governance & Interview Prep',
        duration: 'Weeks 7–8',
        topics: [
          'Scheduled gateways, Row-Level Security (RLS) & deployment pipelines',
          'Portfolio dashboard walkthroughs & BI Analyst mock interviews',
        ],
      },
    ],
    batches: [
      { id: 'pbi-wd', track: 'Weekday Morning Batch', days: 'Mon – Fri', timing: '8:00 AM – 9:30 AM IST', startDate: 'Next Monday', seatsRemaining: 7 },
      { id: 'pbi-we', track: 'Weekend Live Batch', days: 'Sat – Sun', timing: '11:00 AM – 2:00 PM IST', startDate: 'This Saturday', seatsRemaining: 5 },
    ],
  },
  {
    slug: 'sre',
    shortName: 'SRE',
    title: 'SRE',
    vendorLabel: 'Site Reliability Eng',
    domainSubtitle: 'SLOs & Resilience',
    category: 'cloud-devops',
    duration: '10 Weeks · Live Online',
    level: 'Production Site Reliability',
    tagline: 'Engineer highly reliable systems with SLIs, SLOs, error budgets, OpenTelemetry, chaos testing, and incident response.',
    overview:
      'Bridge software architecture and operations with modern SRE discipline—defining measurable SLIs/SLOs, automating toil elimination, distributed tracing, chaos engineering drills, and blameless postmortems.',
    highlights: [
      'Real Production Incident Simulations',
      'Observability & Chaos Engineering Labs',
      '24/7 Mentor Guidance & SRE Mock Rounds',
    ],
    tools: ['SLI / SLO / Error Budgets', 'Prometheus & Grafana', 'OpenTelemetry & Jaeger', 'PagerDuty & Alertmanager', 'Chaos Mesh / Litmus', 'Terraform & Kubernetes'],
    liveProject: {
      title: 'Zero-Blindspot Production Observability & Auto-Remediation Stack',
      partnerContext: 'High-traffic microservices cluster with synthetic probes & automated runbooks',
      deliverable: 'Multi-burn-rate SLO alerts, distributed trace maps, chaos drills & postmortem templates',
    },
    curriculum: [
      {
        id: 'sre-m1',
        title: '01. SRE Foundations, SLIs, SLOs & Error Budgets',
        duration: 'Weeks 1–2',
        topics: [
          'Reliability math, availability tiers, toil quantification & release gates',
          'Designing customer-centric SLIs and multi-window burn-rate alerts',
        ],
      },
      {
        id: 'sre-m2',
        title: '02. Full-Stack Observability: Metrics, Logs & Traces',
        duration: 'Weeks 3–5',
        topics: [
          'Prometheus PromQL, Alertmanager routing & Loki log aggregation',
          'OpenTelemetry instrumentation & distributed latency debugging',
        ],
      },
      {
        id: 'sre-m3',
        title: '03. Incident Command, Load Testing & Chaos Engineering',
        duration: 'Weeks 6–8',
        topics: [
          'On-call playbooks, MTTR reduction, k6 load testing & fault injection',
          'Capacity planning, graceful degradation & multi-region failover',
        ],
      },
      {
        id: 'sre-m4',
        title: '04. Reliability Automation & Senior SRE Interview Drills',
        duration: 'Weeks 9–10',
        topics: [
          'Python/Go automation hooks for self-healing Kubernetes workloads',
          'Production troubleshooting scenarios & system design interviews',
        ],
      },
    ],
    batches: [
      { id: 'sre-wd', track: 'Weekday Evening Batch', days: 'Mon – Fri', timing: '8:00 PM – 9:30 PM IST', startDate: 'Next Monday', seatsRemaining: 5 },
      { id: 'sre-we', track: 'Weekend Intensive Batch', days: 'Sat – Sun', timing: '2:00 PM – 5:00 PM IST', startDate: 'This Saturday', seatsRemaining: 4 },
    ],
  },
  {
    slug: 'snowflake',
    shortName: 'Snowflake',
    title: 'Snowflake',
    vendorLabel: 'Cloud Data Platform',
    domainSubtitle: 'Snowflake Data Cloud',
    category: 'data-engineering',
    duration: '8 Weeks · Live Online',
    level: 'SnowPro Core Aligned',
    tagline: 'Master Snowflake cloud warehousing, Snowpipe streaming, Time Travel, zero-copy cloning, and Snowpark Python.',
    overview:
      'Gain deep hands-on proficiency in Snowflake’s decoupled storage and compute architecture—building continuous ingestion with Snowpipe, dynamic tables, Streams & Tasks, role governance, and cost tuning.',
    highlights: [
      'SnowPro Core Practical Lab Scenarios',
      'Live Streaming & Transformation Projects',
      '24/7 Support & Interview Coaching',
    ],
    tools: ['Snowflake SQL & Warehouses', 'Snowpipe & Stages', 'Streams, Tasks & Dynamic Tables', 'Time Travel & Zero-Copy Clone', 'Snowpark Python & dbt', 'RBAC & Cost Governance'],
    liveProject: {
      title: 'Near-Real-Time Enterprise Analytics Warehouse on Snowflake',
      partnerContext: 'Automated cloud S3/Azure ingestion pipeline feeding curated analytics marts',
      deliverable: 'Snowpipe continuous loading, Streams/Tasks CDC pipeline & warehouse credit governance',
    },
    curriculum: [
      {
        id: 'snw-m1',
        title: '01. Snowflake Architecture, Virtual Warehouses & Micro-Partitions',
        duration: 'Weeks 1–2',
        topics: [
          'Cloud services, compute scaling, clustering keys & caching layers',
          'Stages, file formats (Parquet, JSON, CSV) & COPY INTO bulk loads',
        ],
      },
      {
        id: 'snw-m2',
        title: '02. Continuous Data Pipelines: Snowpipe, Streams & Tasks',
        duration: 'Weeks 3–4',
        topics: [
          'Auto-ingest Snowpipe with cloud event queues',
          'CDC processing with Streams, Task DAGs & Dynamic Tables',
        ],
      },
      {
        id: 'snw-m3',
        title: '03. Time Travel, Data Sharing, Snowpark & dbt',
        duration: 'Weeks 5–6',
        topics: [
          'Time Travel recovery, Fail-safe, zero-copy cloning & Secure Data Sharing',
          'Snowpark Python DataFrames and modular dbt SQL transformations',
        ],
      },
      {
        id: 'snw-m4',
        title: '04. Security, Credit Optimization & SnowPro Interview Prep',
        duration: 'Weeks 7–8',
        topics: [
          'RBAC hierarchies, Dynamic Data Masking & Resource Monitors',
          'Query Profile tuning & Snowflake Data Engineer mock interviews',
        ],
      },
    ],
    batches: [
      { id: 'snw-wd', track: 'Weekday Morning Batch', days: 'Mon – Fri', timing: '7:30 AM – 9:00 AM IST', startDate: 'Next Monday', seatsRemaining: 6 },
      { id: 'snw-we', track: 'Weekend Cohort', days: 'Sat – Sun', timing: '10:00 AM – 1:00 PM IST', startDate: 'This Saturday', seatsRemaining: 5 },
    ],
  },
  {
    slug: 'ai-claude-genai',
    shortName: 'AI & Claude Gen-AI',
    title: 'AI & Claude Training & Gen-AI',
    vendorLabel: 'Claude & Gen-AI',
    domainSubtitle: 'Applied Gen-AI & Agents',
    category: 'ai-fullstack',
    duration: '10 Weeks · Live Online',
    level: 'Beginner to Applied AI Engineer',
    tagline: 'Build production LLM apps, RAG pipelines, MCP tool integrations, and agentic workflows with Anthropic Claude & Gen-AI.',
    overview:
      'Go beyond basic prompting into applied Generative AI engineering—mastering Claude tool use, Model Context Protocol (MCP), retrieval-augmented generation (RAG), vector databases, evaluation harnesses, and safe deployment.',
    highlights: [
      'Hands-On Claude, MCP & Agent Workflows',
      'Live RAG & Enterprise AI Projects',
      '24/7 Lab Support & AI Career Coaching',
    ],
    tools: ['Anthropic Claude API', 'Prompt & Context Engineering', 'Model Context Protocol (MCP)', 'RAG & Vector Databases', 'Agentic Tool Workflows', 'Python / TypeScript AI SDKs'],
    liveProject: {
      title: 'Enterprise Knowledge Assistant & Multi-Tool Claude Agent',
      partnerContext: 'Grounded internal document assistant with citations and structured tool execution',
      deliverable: 'Hybrid vector + keyword RAG pipeline, MCP tool server, eval suite & web interface',
    },
    curriculum: [
      {
        id: 'ai-m1',
        title: '01. Generative AI Foundations & Structured Prompt Engineering',
        duration: 'Weeks 1–2',
        topics: [
          'Transformer fundamentals, context windows, temperature & structured JSON outputs',
          'System prompt architecture, XML structuring & Claude reasoning patterns',
        ],
      },
      {
        id: 'ai-m2',
        title: '02. Retrieval-Augmented Generation (RAG) & Vector Search',
        duration: 'Weeks 3–5',
        topics: [
          'Document chunking strategies, embeddings, pgvector & hybrid retrieval',
          'Reranking, citation grounding & hallucination reduction checks',
        ],
      },
      {
        id: 'ai-m3',
        title: '03. Tool Use, MCP Servers & Multi-Step AI Agents',
        duration: 'Weeks 6–8',
        topics: [
          'Function calling schemas, Model Context Protocol (MCP) & workflow orchestration',
          'Claude Code productivity patterns, guardrails & human-in-the-loop approvals',
        ],
      },
      {
        id: 'ai-m4',
        title: '04. LLM Evaluation, Deployment & AI Engineer Interviews',
        duration: 'Weeks 9–10',
        topics: [
          'Automated eval rubrics, latency/cost optimization & token caching',
          'End-to-end Gen-AI capstone defense & applied AI interviews',
        ],
      },
    ],
    batches: [
      { id: 'ai-wd', track: 'Weekday Evening Batch', days: 'Mon – Fri', timing: '7:30 PM – 9:00 PM IST', startDate: 'Next Monday', seatsRemaining: 5 },
      { id: 'ai-we', track: 'Weekend Live Batch', days: 'Sat – Sun', timing: '10:00 AM – 1:00 PM IST', startDate: 'This Saturday', seatsRemaining: 4 },
    ],
  },
  {
    slug: 'ai-devops-multi-cloud',
    shortName: 'AI DevOps Multi-Cloud',
    title: 'AI DevOps with Multi-Cloud',
    vendorLabel: 'AI + AWS + Azure + GCP',
    domainSubtitle: 'AIOps & Cloud Automation',
    category: 'cloud-devops',
    duration: '12 Weeks · Live Online',
    level: 'Next-Gen AIOps & Platform Eng',
    tagline: 'Combine multi-cloud DevOps (AWS, Azure, GCP) with AI-driven incident triage, automated IaC review, and MLOps/LLMOps.',
    overview:
      'Learn how AI transforms modern cloud operations—automating Terraform generation and security checks, deploying GPU/LLM inference workloads on EKS/AKS/GKE, and building AI-assisted log triage pipelines.',
    highlights: [
      'AI-Assisted Cloud & Kubernetes Ops',
      'GPU & LLM Serving on Multi-Cloud',
      '24/7 Support & High-Growth Role Prep',
    ],
    tools: ['AWS, Azure & GCP', 'LLMops & vLLM / Containers', 'Terraform + AI Code Review', 'Kubernetes GPU Scheduling', 'AI Log Triage & AIOps', 'GitHub Actions & ArgoCD'],
    liveProject: {
      title: 'Self-Diagnosing Multi-Cloud CI/CD & LLM Inference Platform',
      partnerContext: 'Automated pipeline guardrails and containerized AI model serving across cloud clusters',
      deliverable: 'Multi-cloud IaC pipelines, scalable model endpoints & automated AI anomaly runbooks',
    },
    curriculum: [
      {
        id: 'aid-m1',
        title: '01. Multi-Cloud DevOps & Container Architecture',
        duration: 'Weeks 1–3',
        topics: [
          'AWS, Azure & GCP compute, container registries & managed Kubernetes',
          'Terraform IaC baselines and GitOps deployment loops',
        ],
      },
      {
        id: 'aid-m2',
        title: '02. AI Copilots for IaC, Pipelines & Security Gates',
        duration: 'Weeks 4–6',
        topics: [
          'Automating PR policy checks, Dockerfile hardening & Terraform validations',
          'Integrating AI assistants safely inside CI/CD workflows',
        ],
      },
      {
        id: 'aid-m3',
        title: '03. MLOps, LLMOps & GPU Workloads on Cloud',
        duration: 'Weeks 7–9',
        topics: [
          'Model registries, containerized inference autoscaling & vector infra hosting',
          'Cost-aware spot/GPU node pools across EKS, AKS, and GKE',
        ],
      },
      {
        id: 'aid-m4',
        title: '04. AIOps Observability, Capstone & Interview Prep',
        duration: 'Weeks 10–12',
        topics: [
          'Automated root-cause summarization from Prometheus/logs alerts',
          'AIOps & Platform Engineer project demos and mock rounds',
        ],
      },
    ],
    batches: [
      { id: 'aid-wd', track: 'Weekday Evening Batch', days: 'Mon – Fri', timing: '8:00 PM – 9:30 PM IST', startDate: 'Next Monday', seatsRemaining: 5 },
      { id: 'aid-we', track: 'Weekend Batch', days: 'Sat – Sun', timing: '2:00 PM – 5:00 PM IST', startDate: 'This Saturday', seatsRemaining: 4 },
    ],
  },
  {
    slug: 'data-analytics-ai',
    shortName: 'Data Analytics + AI',
    title: 'Data Analytics with AI',
    vendorLabel: 'SQL + Python + AI BI',
    domainSubtitle: 'Analytics & AI Insights',
    category: 'data-engineering',
    duration: '10 Weeks · Live Online',
    level: 'Beginner to AI-Ready Data Analyst',
    tagline: 'Master Excel, SQL, Python analytics, Power BI, and AI-accelerated data storytelling for business decision-making.',
    overview:
      'Turn business metrics into clear insight using industry-standard analytics workflows paired with modern AI assistants—from SQL querying and Python EDA to interactive BI dashboards and automated narrative reporting.',
    highlights: [
      'Ideal for IT & Non-IT Career Starters',
      'Live Domain Analytics Capstones',
      '24/7 Support & Analyst Interview Prep',
    ],
    tools: ['Advanced Excel & SQL', 'Python (Pandas & NumPy)', 'Power BI & Dashboards', 'AI Copilot for Data EDA', 'A/B Testing & KPIs', 'Automated Insight Summaries'],
    liveProject: {
      title: 'Customer Retention, Funnel Conversion & AI Forecasting Suite',
      partnerContext: 'Retail and SaaS datasets analyzed end to end with executive visual reports',
      deliverable: 'Cleaned SQL marts, Python cohort notebooks, Power BI visuals & AI trend narratives',
    },
    curriculum: [
      {
        id: 'daa-m1',
        title: '01. Advanced Excel, Statistics & SQL Data Querying',
        duration: 'Weeks 1–3',
        topics: [
          'Lookup models, Pivot reporting, hypothesis basics & KPI design',
          'SQL joins, CTEs, window functions & analytical aggregations',
        ],
      },
      {
        id: 'daa-m2',
        title: '02. Python Data Analysis & Exploratory Visualization',
        duration: 'Weeks 4–5',
        topics: [
          'Data wrangling with Pandas, missing-value cleanup & cohort tables',
          'Seaborn/Matplotlib visual checks and anomaly discovery',
        ],
      },
      {
        id: 'daa-m3',
        title: '03. Power BI & AI-Accelerated Analytics Workflows',
        duration: 'Weeks 6–8',
        topics: [
          'Building interactive dashboards and verified DAX measures',
          'Safe AI prompting for SQL validation, formula generation & insight summaries',
        ],
      },
      {
        id: 'daa-m4',
        title: '04. Capstone Case Study & Data Analyst Mock Interviews',
        duration: 'Weeks 9–10',
        topics: [
          'Business case presentations using clear charts & architecture pictures',
          'SQL live coding drills & analytics portfolio reviews',
        ],
      },
    ],
    batches: [
      { id: 'daa-wd', track: 'Weekday Morning Batch', days: 'Mon – Fri', timing: '9:00 AM – 10:30 AM IST', startDate: 'Next Monday', seatsRemaining: 7 },
      { id: 'daa-we', track: 'Weekend Live Batch', days: 'Sat – Sun', timing: '10:00 AM – 1:00 PM IST', startDate: 'This Saturday', seatsRemaining: 6 },
    ],
  },
  {
    slug: 'kubops',
    shortName: 'KubOps',
    title: 'KubOps',
    vendorLabel: 'Kubernetes Operations',
    domainSubtitle: 'Production K8s & GitOps',
    category: 'cloud-devops',
    duration: '8 Weeks · Live Online',
    level: 'CKA / CKAD Production Grade',
    tagline: 'Deep-dive into Kubernetes cluster architecture, Helm, ArgoCD GitOps, Istio service mesh, RBAC, and day-2 operations.',
    overview:
      'Go far beyond basic pod YAML—administer production Kubernetes clusters across networking (CNI), persistent storage, HPA/Karpenter autoscaling, ArgoCD GitOps delivery, policy enforcement, and zero-downtime upgrades.',
    highlights: [
      'Hands-On CKA / CKAD Lab Drills',
      'Live Multi-Service GitOps Project',
      '24/7 Support & K8s Troubleshooting Prep',
    ],
    tools: ['Kubernetes Core & etcd', 'Helm & Kustomize', 'ArgoCD GitOps', 'Ingress & Service Mesh', 'RBAC & NetworkPolicies', 'Karpenter & HPA Autoscaling'],
    liveProject: {
      title: 'Multi-Tenant Production Kubernetes & ArgoCD GitOps Platform',
      partnerContext: 'Resilient microservices platform with automated canary rollouts and policy gates',
      deliverable: 'RBAC isolation, TLS Ingress routing, Helm release charts & live cluster upgrade drill',
    },
    curriculum: [
      {
        id: 'kub-m1',
        title: '01. Kubernetes Internals, Scheduling & Core Workloads',
        duration: 'Weeks 1–2',
        topics: [
          'Control plane (API server, etcd, scheduler, kubelet) & node architecture',
          'Deployments, StatefulSets, DaemonSets, affinity & resource quotas',
        ],
      },
      {
        id: 'kub-m2',
        title: '02. K8s Networking, Ingress, Storage & Security',
        duration: 'Weeks 3–4',
        topics: [
          'Services, CoreDNS, CNI plugins, Ingress controllers & NetworkPolicies',
          'PV/PVC dynamic provisioning, Secrets encryption & RBAC hardening',
        ],
      },
      {
        id: 'kub-m3',
        title: '03. Helm Packaging, ArgoCD GitOps & Autoscaling',
        duration: 'Weeks 5–6',
        topics: [
          'Templated Helm charts, Kustomize overlays & ArgoCD sync waves',
          'HPA, VPA, Cluster Autoscaler & zero-downtime Canary rollouts',
        ],
      },
      {
        id: 'kub-m4',
        title: '04. Day-2 Troubleshooting, Upgrades & CKA Interview Drills',
        duration: 'Weeks 7–8',
        topics: [
          'CrashLoopBackOff, DNS, etcd backup/restore & node drain repairs',
          'Timed CKA scenario labs & Kubernetes platform interviews',
        ],
      },
    ],
    batches: [
      { id: 'kub-wd', track: 'Weekday Evening Batch', days: 'Mon – Fri', timing: '7:00 PM – 8:30 PM IST', startDate: 'Next Monday', seatsRemaining: 6 },
      { id: 'kub-we', track: 'Weekend Cohort', days: 'Sat – Sun', timing: '10:30 AM – 1:30 PM IST', startDate: 'This Saturday', seatsRemaining: 4 },
    ],
  },
  {
    slug: 'finops',
    shortName: 'FinOps',
    title: 'FinOps',
    vendorLabel: 'Cloud FinOps Foundation',
    domainSubtitle: 'Cloud Cost & Unit Economics',
    category: 'cloud-devops',
    duration: '6 Weeks · Live Online',
    level: 'FinOps Practitioner Aligned',
    tagline: 'Master cloud cost visibility, AWS/Azure/GCP billing optimization, Kubernetes unit economics, and automated governance.',
    overview:
      'Bridge engineering, finance, and leadership teams with practical Cloud FinOps—implementing tagging policies, FOCUS billing analysis, Savings Plans/Reserved Instances, Kubernetes idle-spend cleanup, and showback dashboards.',
    highlights: [
      'Real Multi-Cloud Billing Optimization Labs',
      'Tagging, Rightsizing & Kubernetes FinOps',
      '24/7 Mentor Support & Role Prep',
    ],
    tools: ['AWS Cost Explorer & CUR', 'Azure Cost Management', 'GCP Billing & BigQuery', 'Kubecost & OpenCost', 'Infracost & Tag Policies', 'FOCUS Billing Schema'],
    liveProject: {
      title: 'Enterprise Cloud Spend Reduction & Unit Cost Governance Playbook',
      partnerContext: 'Simulated multi-account cloud billing dataset with overprovisioned compute & storage',
      deliverable: 'Tagging compliance guardrails, commitment purchasing plan & 30%+ waste reduction report',
    },
    curriculum: [
      {
        id: 'fin-m1',
        title: '01. FinOps Framework, Inform Phase & FOCUS Billing',
        duration: 'Weeks 1–2',
        topics: [
          'FinOps principles, personas, cost allocation & tagging taxonomy',
          'Querying AWS CUR, Azure exports & GCP BigQuery billing logs',
        ],
      },
      {
        id: 'fin-m2',
        title: '02. Optimize Phase: Rightsizing, Spot & Commitments',
        duration: 'Weeks 3–4',
        topics: [
          'Compute rightsizing, idle EBS/snapshot cleanup & S3 lifecycle tiers',
          'Savings Plans, Reserved Instances (RI) & CUD commitment strategy',
        ],
      },
      {
        id: 'fin-m3',
        title: '03. Kubernetes FinOps, Infracost & Automated Guardrails',
        duration: 'Weeks 5–6',
        topics: [
          'Namespace showback/chargeback with OpenCost and Infracost PR checks',
          'Anomaly budgets, unit economics KPIs & FinOps Practitioner interviews',
        ],
      },
    ],
    batches: [
      { id: 'fin-wd', track: 'Weekday Evening Batch', days: 'Mon – Fri', timing: '8:30 PM – 9:45 PM IST', startDate: 'Next Monday', seatsRemaining: 6 },
      { id: 'fin-we', track: 'Weekend Batch', days: 'Sat – Sun', timing: '3:00 PM – 5:30 PM IST', startDate: 'This Saturday', seatsRemaining: 5 },
    ],
  },
  {
    slug: 'java-fullstack',
    shortName: 'Java Fullstack',
    title: 'Java Fullstack (Web Developer Course)',
    vendorLabel: 'Java · Spring Boot · React',
    domainSubtitle: 'Web Developer Course',
    category: 'ai-fullstack',
    duration: '14 Weeks · Live Online',
    level: 'Beginner to Fullstack Web Developer',
    tagline: 'Build production web applications from scratch with Core Java, Spring Boot microservices, SQL, React UI, and cloud deploy.',
    overview:
      'Complete web developer curriculum combining Java backend engineering and modern frontend interfaces—covering OOP, Collections, Spring Boot REST APIs, Spring Security/JWT, PostgreSQL/MySQL, HTML/CSS/React, and Docker deployment.',
    highlights: [
      'Complete Frontend + Backend Web Projects',
      'DSA Logic + System Design Practice',
      '24/7 Code Support & Placement Interviews',
    ],
    tools: ['Core Java & Streams', 'Spring Boot & JPA', 'Spring Security (JWT)', 'MySQL & PostgreSQL', 'HTML, CSS, TypeScript & React', 'Git, Maven & Docker'],
    liveProject: {
      title: 'Full-Stack Enterprise Booking & Order Management Web Platform',
      partnerContext: 'Production React UI integrated with Spring Boot microservices & SQL persistence',
      deliverable: 'JWT auth, REST APIs, responsive dashboard UI, unit tests & Dockerized cloud deploy',
    },
    curriculum: [
      {
        id: 'jfs-m1',
        title: '01. Core Java, OOP Design, Collections & DSA Logic',
        duration: 'Weeks 1–4',
        topics: [
          'OOP principles, exception handling, Streams API, concurrency & JDBC',
          'Problem-solving patterns in arrays, strings, maps & recursion',
        ],
      },
      {
        id: 'jfs-m2',
        title: '02. Databases, Spring Boot REST APIs & Security',
        duration: 'Weeks 5–8',
        topics: [
          'Relational schema design in MySQL/PostgreSQL & Spring Data JPA',
          'Building layered REST services, validation & JWT authentication',
        ],
      },
      {
        id: 'jfs-m3',
        title: '03. Modern Web Frontend: HTML, CSS, JavaScript & React',
        duration: 'Weeks 9–11',
        topics: [
          'Responsive UI layouts, TypeScript basics, React hooks & routing',
          'Connecting frontend views seamlessly to Spring Boot APIs',
        ],
      },
      {
        id: 'jfs-m4',
        title: '04. Testing, Cloud Deployment & Web Developer Interviews',
        duration: 'Weeks 12–14',
        topics: [
          'JUnit/Mockito tests, Docker packaging & CI deployment workflows',
          'Code walkthrough capstones & Java Fullstack mock interviews',
        ],
      },
    ],
    batches: [
      { id: 'jfs-wd', track: 'Weekday Morning Batch', days: 'Mon – Fri', timing: '8:00 AM – 9:30 AM IST', startDate: 'Next Monday', seatsRemaining: 6 },
      { id: 'jfs-we', track: 'Weekend Live Batch', days: 'Sat – Sun', timing: '10:00 AM – 1:00 PM IST', startDate: 'This Saturday', seatsRemaining: 5 },
    ],
  },
  {
    slug: 'fullstack-python-ai',
    shortName: 'Fullstack Python + AI',
    title: 'Fullstack Python with AI',
    vendorLabel: 'Python · FastAPI · React · AI',
    domainSubtitle: 'Web Apps & Applied AI',
    category: 'ai-fullstack',
    duration: '12 Weeks · Live Online',
    level: 'Beginner to AI Fullstack Developer',
    tagline: 'Develop modern fullstack Python applications powered by FastAPI, Django, React, SQL, and embedded AI workflows.',
    overview:
      'Master clean Python software engineering alongside modern web UI and LLM integrations—building FastAPI/Django backends, PostgreSQL + pgvector persistence, React frontends, and AI-enabled product features.',
    highlights: [
      'Python Backend + Modern React UI + AI',
      'Live SaaS & AI Capstone Deployment',
      '24/7 Support & Fullstack Interview Prep',
    ],
    tools: ['Python 3 & AsyncIO', 'FastAPI & Django REST', 'PostgreSQL & pgvector', 'React & Tailwind CSS', 'LLM / RAG API Integration', 'Docker & Cloud Hosting'],
    liveProject: {
      title: 'AI-Powered SaaS Workspace With FastAPI, React & Vector Search',
      partnerContext: 'Multi-user web app combining CRUD APIs, semantic document Q&A, and auth',
      deliverable: 'Authenticated React dashboard, async FastAPI backend, pgvector RAG & cloud deploy',
    },
    curriculum: [
      {
        id: 'fpa-m1',
        title: '01. Python Programming, Data Structures & Clean OOP',
        duration: 'Weeks 1–3',
        topics: [
          'Pythonic patterns, decorators, virtual environments, async & testing',
          'Algorithmic problem solving & modular code organization',
        ],
      },
      {
        id: 'fpa-m2',
        title: '02. FastAPI, Django REST & PostgreSQL Databases',
        duration: 'Weeks 4–6',
        topics: [
          'Designing Pydantic schemas, REST endpoints & OAuth/JWT sessions',
          'SQLAlchemy / ORM queries, migrations & indexing in PostgreSQL',
        ],
      },
      {
        id: 'fpa-m3',
        title: '03. React Frontend & Embedded AI Capabilities',
        duration: 'Weeks 7–9',
        topics: [
          'Component architecture, state management & responsive Tailwind interfaces',
          'Streaming LLM responses, embeddings & RAG endpoints from FastAPI',
        ],
      },
      {
        id: 'fpa-m4',
        title: '04. Docker, CI/CD & Fullstack AI Interviews',
        duration: 'Weeks 10–12',
        topics: [
          'Containerizing backend + UI services with automated test checks',
          'Live product demo & Fullstack Python AI mock interviews',
        ],
      },
    ],
    batches: [
      { id: 'fpa-wd', track: 'Weekday Evening Batch', days: 'Mon – Fri', timing: '7:00 PM – 8:30 PM IST', startDate: 'Next Monday', seatsRemaining: 6 },
      { id: 'fpa-we', track: 'Weekend Cohort', days: 'Sat – Sun', timing: '11:00 AM – 2:00 PM IST', startDate: 'This Saturday', seatsRemaining: 5 },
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
    course: 'AWS DevOps',
    rating: 5,
    quote:
      'StackUpgrade training is best, rock solid basics. AWS DevOps training I have joined – StackUpgrade training is best, rock solid basics and expert level explanation with diagrams, the foundation for AWS DevOps what StackUpgrade provided was utmost best, keep training like this StackUpgrade Thank you!',
  },
  {
    id: 'rev-2',
    initials: 'SP',
    name: 'Shankar Patil',
    role: 'Student',
    course: 'Azure DevOps',
    rating: 5,
    quote:
      'Excellent in approach to teaching all the concepts. I opted for Azure DevOps and cloud courses offered by StackUpgrade. The approach to teaching all the concepts was excellent. Kudos and I highly recommend getting your training done from this institute. Thank you.',
  },
  {
    id: 'rev-3',
    initials: 'NA',
    name: 'Nidhi Ashtikar',
    role: 'Student',
    course: 'AWS Data Engineering',
    rating: 5,
    quote:
      'Wonderful experience with StackUpgrade. It was a wonderful experience with StackUpgrade, AWS Data Engineering was taught very well and all the concepts are clear.',
  },
  {
    id: 'rev-4',
    initials: 'ST',
    name: 'Shubham Thaware',
    role: 'Student',
    course: 'AWS DevOps',
    rating: 5,
    quote:
      'Recommended to all who are looking for an AWS DevOps course. I joined the class one month ago, and our StackUpgrade trainer covered all topics which are required for the course and explained very well with examples. I had a great experience.',
  },
  {
    id: 'rev-5',
    initials: 'RN',
    name: 'Rupak Nayak',
    role: 'Student',
    course: 'Linux Administration',
    rating: 5,
    quote:
      'Thanks to StackUpgrade. The excellent teaching style and being a non-IT professional. I can say the best institute to gain Linux and networking knowledge from.',
  },
  {
    id: 'rev-6',
    initials: 'VM',
    name: 'Venugopal Muddapati',
    role: 'Student',
    course: 'CCNA & CCNP',
    rating: 5,
    quote:
      'Teaching skills are too good. StackUpgrade is having good knowledge across routing, switching, and cloud infrastructure. The teaching skills are too good.',
  },
  {
    id: 'rev-7',
    initials: 'AK',
    name: 'Ankit Kumar',
    role: 'Student',
    course: 'GCP DevOps',
    rating: 5,
    highlightFocus: 'Training',
    quote: 'Good knowledge on course. Great Faculty with good hands-on lab knowledge on GCP DevOps.',
  },
  {
    id: 'rev-8',
    initials: 'SK',
    name: 'Sai Kiran',
    role: 'Cloud Engineer',
    course: 'DevOps with Multi-Cloud',
    rating: 5,
    highlightFocus: 'Training Institute',
    quote:
      'Best IT training institute for multi-cloud mastery. Covering AWS, Azure, and GCP side by side with detailed architecture pictures and step-by-step training sessions gave me complete production confidence.',
  },
  {
    id: 'rev-9',
    initials: 'MR',
    name: 'Meghana Rao',
    role: 'AI Developer',
    course: 'AI & Claude Training & Gen-AI',
    rating: 5,
    highlightFocus: 'Digital Training',
    quote:
      'Outstanding digital training experience! Learning Claude workflows, Gen-AI agents, and RAG online with recorded session videos and clear visual pictures made every concept easy to practice at home.',
  },
  {
    id: 'rev-10',
    initials: 'KV',
    name: 'Karthik Verma',
    role: 'Analytics Lead',
    course: 'Snowflake & Power BI',
    rating: 5,
    highlightFocus: 'Videos & Pictures',
    quote:
      'The trainer uses crisp workflow pictures and shares full revision videos after every class. Snowflake pipelines, Power BI DAX, and Data Analytics with AI were taught clearly from day one.',
  },
  {
    id: 'rev-11',
    initials: 'PD',
    name: 'Pooja Deshmukh',
    role: 'Web Developer',
    course: 'Java Fullstack (Web Developer Course)',
    rating: 5,
    highlightFocus: 'Training',
    quote:
      'Practical fullstack training from core Java and Spring Boot APIs to responsive web UI. Real project code reviews and 24/7 doubt support helped me clear my web developer interviews smoothly.',
  },
  {
    id: 'rev-12',
    initials: 'RK',
    name: 'Rohan Kulkarni',
    role: 'Platform Engineer',
    course: 'SRE, KubOps & FinOps',
    rating: 5,
    highlightFocus: 'Training Institute',
    quote:
      'Rare training institute that teaches real KubOps, SRE observability, and FinOps cost control together. Structured lab exercises and mock interviews set StackUpgrade apart.',
  },
];

export const HYDERABAD_BRANCHES: HyderabadCenter[] = [
  {
    id: 'hyd-miyapur',
    name: 'Miyapur (Corporate Office)',
    role: 'Corporate Office & Flagship Center',
    areaNote: 'Headquarters, corporate training partnerships, admissions desk & architectural lab studios',
  },
  {
    id: 'hyd-kphb',
    name: 'KPHB',
    role: 'Hyderabad Branch',
    areaNote: 'Kukatpally Housing Board · Live batch support, mock interview pods & cloud workshops',
  },
  {
    id: 'hyd-ameerpet',
    name: 'Ameerpet',
    role: 'Hyderabad Branch',
    areaNote: 'Multi-Cloud DevOps, Data Engineering, AI & Fullstack hands-on training center',
  },
  {
    id: 'hyd-dilsukhnagar',
    name: 'Dilsukhnagar',
    role: 'Hyderabad Branch',
    areaNote: 'CCNA, CCNP, Linux Administration, Hardware & Networking and career starter hub',
  },
];

export const CITY_BRANCHES: CityBranch[] = [
  {
    id: 'hyderabad',
    city: 'Hyderabad',
    tag: 'Corporate HQ & 4 Local Centers',
    addressNote:
      'Flagship headquarters at Miyapur (Corporate Office) along with dedicated centers at KPHB, Ameerpet, and Dilsukhnagar.',
    highlights: ['Miyapur (Corporate Office)', 'KPHB · Ameerpet · Dilsukhnagar', 'Classroom + Digital Labs'],
    subBranches: HYDERABAD_BRANCHES,
  },
  {
    id: 'mumbai',
    city: 'Mumbai',
    tag: 'West India Hub',
    addressNote:
      'Serving cloud, FinOps, data analytics, and fullstack learners as well as enterprise teams across Mumbai, Navi Mumbai, and Thane.',
    highlights: ['Cloud, FinOps & Data Batches', 'Digital Live Classrooms', 'Enterprise Hiring Drives'],
  },
  {
    id: 'bengaluru',
    city: 'Bengaluru',
    tag: 'Tech Capital Hub',
    addressNote:
      'Supporting software engineers and freshers in Bengaluru across AI & Claude Gen-AI, SRE, KubOps, and Multi-Cloud DevOps.',
    highlights: ['AI, Gen-AI & SRE Tracks', 'Product Company Interview Prep', '24/7 Live Mentor Support'],
  },
  {
    id: 'chennai',
    city: 'Chennai',
    tag: 'Enterprise Delivery Hub',
    addressNote:
      'Delivering live instructor-led training for IT professionals in Chennai across Java Fullstack, Cloud DevOps, Data Engineering, and Networking.',
    highlights: ['IT Services Placement Support', 'Online & Corporate Sprints', 'Real Partner Capstones'],
  },
  {
    id: 'pune',
    city: 'Pune',
    tag: 'Engineering & Cloud Hub',
    addressNote:
      'Helping Pune developers and sysadmins transition into AI DevOps with Multi-Cloud, Fullstack Python with AI, Snowflake, and Power BI.',
    highlights: ['Fullstack & Multi-Cloud Tracks', 'Weekday & Weekend Batches', 'Mock Interviews & Resume Prep'],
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
    'For cloud, data, and networking engineers based in Hyderabad and across India, local multi-AZ availability translates directly into sustained enterprise demand for AWS, Azure, and GCP DevOps engineers, cloud data engineering specialists, Linux administrators, and Cisco networking engineers.',
    'At StackUpgrade in Hyderabad, our AWS DevOps and Data Engineering tracks are built directly around real-world multi-AZ architectures, disaster recovery topologies, and partner-led deployments so learners are prepared for the projects hiring teams are building right now.',
  ],
};

export const QUICK_SUPPORT_ANSWERS: { id: string; question: string; answer: string }[] = [
  {
    id: 'batches',
    question: 'When do the next live online batches start?',
    answer:
      'New weekday (morning/evening IST) and weekend cohorts start every week across Cloud & Multi-Cloud DevOps, SRE, KubOps, FinOps, Data Engineering, Power BI, Snowflake, AI & Claude Gen-AI, Java/Python Fullstack, CCNA, CCNP, Hardware & Networking, and Linux Administration.',
  },
  {
    id: 'branches',
    question: 'Where are StackUpgrade branches located?',
    answer:
      'We operate across Mumbai, Bengaluru, Chennai, Hyderabad, and Pune. In Hyderabad, our branches are located at Miyapur (Corporate Office), KPHB, Ameerpet, and Dilsukhnagar—alongside full digital live training nationwide.',
  },
  {
    id: 'non-it',
    question: 'Can non-IT professionals join these programs?',
    answer:
      'Yes. We begin from rock-solid basics using visual diagrams, architecture pictures, recorded revision videos, and step-by-step live labs.',
  },
  {
    id: 'projects',
    question: 'Do courses include real-time projects and job support?',
    answer:
      'Every program includes live projects supported by industry partners, 24/7 technical doubt assistance, resume structuring, and role-specific mock interviews.',
  },
];
