export type CourseCategory = 'cloud-devops' | 'data-engineering' | 'networking-linux';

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
      {
        title: 'Industry-Approved Syllabi',
        subtitle: 'AWS, Azure & GCP DevOps, Data Eng, CCNA, CCNP, Networking & Linux',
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
    quote: 'Good knowledge on course. Great Faculty with good hands-on lab knowledge on GCP DevOps.',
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
      'New weekday (morning/evening IST) and weekend cohorts start every week across AWS DevOps, Azure DevOps, GCP DevOps, AWS/Azure/GCP Data Engineering, CCNA, CCNP, Hardware & Networking, and Linux Administration.',
  },
  {
    id: 'non-it',
    question: 'Can non-IT professionals join these programs?',
    answer:
      'Yes. We begin from rock-solid basics—including Hardware & Networking and Linux Administration—using visual diagrams and step-by-step live labs.',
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
      'Yes. We tailor private virtual classrooms, cloud/DevOps workshops, data engineering sprints, and infrastructure upskilling tracks for enterprise teams.',
  },
];
