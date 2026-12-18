import {
  Activity,
  BarChart3,
  Bot,
  Boxes,
  Cloud,
  Code2,
  Cpu,
  Database,
  DollarSign,
  GitBranch,
  HardDrive,
  Layers,
  Network,
  Server,
  Snowflake,
  Sparkles,
  Terminal,
} from 'lucide-react';

interface CourseArtworkProps {
  slug: string;
  shortName: string;
  vendorLabel: string;
}

const THEME_CONFIG: Record<
  string,
  {
    bgClass: string;
    accentColor: string;
    secondaryColor: string;
    codeTag: string;
  }
> = {
  'aws-devops': {
    bgClass: 'from-[#0B1528] via-[#132347] to-[#1E3A8A]',
    accentColor: '#FBBF24',
    secondaryColor: '#38BDF8',
    codeTag: 'EKS · Terraform · CI/CD',
  },
  'azure-devops': {
    bgClass: 'from-[#082F49] via-[#0C4A6E] to-[#1E3A8A]',
    accentColor: '#38BDF8',
    secondaryColor: '#2DD4BF',
    codeTag: 'AZ-400 · AKS · Bicep',
  },
  'gcp-devops': {
    bgClass: 'from-[#09152B] via-[#0F2942] to-[#134E4A]',
    accentColor: '#2DD4BF',
    secondaryColor: '#34D399',
    codeTag: 'GKE · Cloud Build · SRE',
  },
  'aws-data-eng': {
    bgClass: 'from-[#0B1528] via-[#1E293B] to-[#312E81]',
    accentColor: '#FBBF24',
    secondaryColor: '#A5B4FC',
    codeTag: 'Glue · PySpark · Redshift',
  },
  'azure-data-eng': {
    bgClass: 'from-[#0F1E3D] via-[#1E1B4B] to-[#0F766E]',
    accentColor: '#2DD4BF',
    secondaryColor: '#818CF8',
    codeTag: 'ADF · Databricks · Synapse',
  },
  'gcp-data-eng': {
    bgClass: 'from-[#042F2E] via-[#0F1E3D] to-[#1E3A8A]',
    accentColor: '#34D399',
    secondaryColor: '#FBBF24',
    codeTag: 'BigQuery · Dataflow · Beam',
  },
  ccna: {
    bgClass: 'from-[#0B1528] via-[#1E293B] to-[#0E7490]',
    accentColor: '#38BDF8',
    secondaryColor: '#2DD4BF',
    codeTag: '200-301 · OSPF · VLANs',
  },
  ccnp: {
    bgClass: 'from-[#111827] via-[#1E293B] to-[#1D4ED8]',
    accentColor: '#60A5FA',
    secondaryColor: '#FBBF24',
    codeTag: 'ENCOR · BGP · MPLS',
  },
  'hardware-networking': {
    bgClass: 'from-[#0F172A] via-[#1E293B] to-[#0F766E]',
    accentColor: '#2DD4BF',
    secondaryColor: '#FBBF24',
    codeTag: 'BIOS · LAN · Windows AD',
  },
  'linux-administration': {
    bgClass: 'from-[#09152B] via-[#1E293B] to-[#334155]',
    accentColor: '#34D399',
    secondaryColor: '#38BDF8',
    codeTag: 'RHEL · LVM · Bash · SELinux',
  },
  'devops-multi-cloud': {
    bgClass: 'from-[#0B1528] via-[#1D4ED8] to-[#0F766E]',
    accentColor: '#FBBF24',
    secondaryColor: '#2DD4BF',
    codeTag: 'AWS + Azure + GCP · IaC',
  },
  'power-bi': {
    bgClass: 'from-[#1E293B] via-[#78350F] to-[#0B1528]',
    accentColor: '#FBBF24',
    secondaryColor: '#F59E0B',
    codeTag: 'Power Query · DAX · RLS',
  },
  sre: {
    bgClass: 'from-[#09152B] via-[#134E4A] to-[#0F172A]',
    accentColor: '#2DD4BF',
    secondaryColor: '#FBBF24',
    codeTag: 'SLOs · OpenTelemetry · Chaos',
  },
  snowflake: {
    bgClass: 'from-[#082F49] via-[#0369A1] to-[#0F172A]',
    accentColor: '#38BDF8',
    secondaryColor: '#E0F2FE',
    codeTag: 'Snowpipe · Streams · Snowpark',
  },
  'ai-claude-genai': {
    bgClass: 'from-[#1E1B4B] via-[#4C1D95] to-[#0B1528]',
    accentColor: '#F59E0B',
    secondaryColor: '#2DD4BF',
    codeTag: 'Claude · RAG · MCP · Agents',
  },
  'ai-devops-multi-cloud': {
    bgClass: 'from-[#0B1528] via-[#312E81] to-[#0F766E]',
    accentColor: '#2DD4BF',
    secondaryColor: '#FBBF24',
    codeTag: 'AIOps · LLMOps · Multi-Cloud',
  },
  'data-analytics-ai': {
    bgClass: 'from-[#0F172A] via-[#0F766E] to-[#1E3A8A]',
    accentColor: '#34D399',
    secondaryColor: '#FBBF24',
    codeTag: 'SQL · Python · BI · AI EDA',
  },
  kubops: {
    bgClass: 'from-[#0B1528] via-[#1E3A8A] to-[#1E293B]',
    accentColor: '#60A5FA',
    secondaryColor: '#2DD4BF',
    codeTag: 'CKA · Helm · ArgoCD · Istio',
  },
  finops: {
    bgClass: 'from-[#064E3B] via-[#0F766E] to-[#0F172A]',
    accentColor: '#FBBF24',
    secondaryColor: '#34D399',
    codeTag: 'CUR · OpenCost · Unit Economics',
  },
  'java-fullstack': {
    bgClass: 'from-[#1E293B] via-[#7C2D12] to-[#0F172A]',
    accentColor: '#FB923C',
    secondaryColor: '#FBBF24',
    codeTag: 'Java · Spring Boot · React',
  },
  'fullstack-python-ai': {
    bgClass: 'from-[#0F1E3D] via-[#047857] to-[#1E1B4B]',
    accentColor: '#34D399',
    secondaryColor: '#FBBF24',
    codeTag: 'FastAPI · React · pgvector AI',
  },
};

function CourseIcon({ slug, className }: { slug: string; className?: string }) {
  switch (slug) {
    case 'aws-devops':
    case 'devops-multi-cloud':
      return <Cloud className={className} />;
    case 'azure-devops':
      return <Layers className={className} />;
    case 'gcp-devops':
      return <GitBranch className={className} />;
    case 'aws-data-eng':
    case 'azure-data-eng':
    case 'gcp-data-eng':
      return <Database className={className} />;
    case 'ccna':
      return <Network className={className} />;
    case 'ccnp':
      return <Server className={className} />;
    case 'hardware-networking':
      return <HardDrive className={className} />;
    case 'linux-administration':
      return <Terminal className={className} />;
    case 'power-bi':
    case 'data-analytics-ai':
      return <BarChart3 className={className} />;
    case 'sre':
      return <Activity className={className} />;
    case 'snowflake':
      return <Snowflake className={className} />;
    case 'ai-claude-genai':
      return <Sparkles className={className} />;
    case 'ai-devops-multi-cloud':
      return <Bot className={className} />;
    case 'kubops':
      return <Boxes className={className} />;
    case 'finops':
      return <DollarSign className={className} />;
    case 'java-fullstack':
    case 'fullstack-python-ai':
      return <Code2 className={className} />;
    default:
      return <Cpu className={className} />;
  }
}

export function CourseArtwork({ slug, shortName, vendorLabel }: CourseArtworkProps) {
  const theme = THEME_CONFIG[slug] || THEME_CONFIG['aws-devops'];

  return (
    <div
      className={`relative h-32 w-full rounded-xl overflow-hidden bg-gradient-to-br ${theme.bgClass} border border-slate-900/10 p-4 flex flex-col justify-between select-none`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 320 128"
        className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
        fill="none"
      >
        <path
          d="M0 96 H90 L120 66 H210 L240 36 H320"
          stroke={theme.accentColor}
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <path
          d="M20 32 H110 L145 66 H250 L285 96 H320"
          stroke={theme.secondaryColor}
          strokeWidth="1"
          opacity="0.65"
        />
        <circle cx="120" cy="66" r="4" fill={theme.accentColor} />
        <circle cx="210" cy="66" r="4" fill={theme.secondaryColor} />
        <circle cx="240" cy="36" r="3" fill={theme.accentColor} />
        <rect
          x="196"
          y="22"
          width="96"
          height="58"
          rx="8"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth="1"
        />
        <rect
          x="220"
          y="46"
          width="84"
          height="58"
          rx="8"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="text-[11px] font-mono text-slate-300 tracking-wide truncate">
          {theme.codeTag}
        </span>
        <span
          className="w-8 h-8 rounded-lg bg-white/10 backdrop-blur-xs border border-white/15 inline-flex items-center justify-center text-white shrink-0"
          aria-hidden="true"
        >
          <CourseIcon slug={slug} className="w-4 h-4" />
        </span>
      </div>

      <div className="relative z-10 flex flex-col gap-0.5 min-w-0">
        <span className="font-display text-[19px] leading-tight font-extrabold tracking-tight text-white truncate">
          {shortName}
        </span>
        <span className="text-[11px] font-mono text-slate-300/90 truncate">{vendorLabel}</span>
      </div>
    </div>
  );
}
