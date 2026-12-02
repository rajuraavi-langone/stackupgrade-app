import { Cloud, Cpu, Database, GitBranch, Globe, Layers, Terminal } from 'lucide-react';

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
  aws: {
    bgClass: 'from-[#0B1528] via-[#132347] to-[#1E3A8A]',
    accentColor: '#FBBF24',
    secondaryColor: '#38BDF8',
    codeTag: 'ap-south-2 · Multi-AZ',
  },
  devops: {
    bgClass: 'from-[#09152B] via-[#0F2942] to-[#134E4A]',
    accentColor: '#2DD4BF',
    secondaryColor: '#34D399',
    codeTag: 'CI/CD · EKS · GitOps',
  },
  java: {
    bgClass: 'from-[#0B1528] via-[#1E293B] to-[#312E81]',
    accentColor: '#A5B4FC',
    secondaryColor: '#FBBF24',
    codeTag: 'Java 17 · Spring Boot 3',
  },
  azure: {
    bgClass: 'from-[#082F49] via-[#0C4A6E] to-[#1E3A8A]',
    accentColor: '#38BDF8',
    secondaryColor: '#2DD4BF',
    codeTag: 'AZ-104 · AKS · Bicep',
  },
  'full-stack': {
    bgClass: 'from-[#0F1E3D] via-[#1E1B4B] to-[#0F766E]',
    accentColor: '#2DD4BF',
    secondaryColor: '#818CF8',
    codeTag: 'React · Node · PostgreSQL',
  },
  python: {
    bgClass: 'from-[#042F2E] via-[#0F1E3D] to-[#1E3A8A]',
    accentColor: '#34D399',
    secondaryColor: '#FBBF24',
    codeTag: 'Python 3.12 · FastAPI',
  },
  abap: {
    bgClass: 'from-[#0B1528] via-[#1E293B] to-[#0E7490]',
    accentColor: '#38BDF8',
    secondaryColor: '#FBBF24',
    codeTag: 'S/4HANA · CDS · OData',
  },
};

function CourseIcon({ slug, className }: { slug: string; className?: string }) {
  switch (slug) {
    case 'aws':
      return <Cloud className={className} />;
    case 'devops':
      return <GitBranch className={className} />;
    case 'java':
      return <Cpu className={className} />;
    case 'azure':
      return <Layers className={className} />;
    case 'full-stack':
      return <Globe className={className} />;
    case 'python':
      return <Terminal className={className} />;
    case 'abap':
      return <Database className={className} />;
    default:
      return <Cloud className={className} />;
  }
}

export function CourseArtwork({ slug, shortName, vendorLabel }: CourseArtworkProps) {
  const theme = THEME_CONFIG[slug] || THEME_CONFIG.aws;

  return (
    <div
      className={`relative h-32 w-full rounded-xl overflow-hidden bg-gradient-to-br ${theme.bgClass} border border-slate-900/10 p-4 flex flex-col justify-between select-none`}
    >
      {/* Architectural Topology Vector Pattern */}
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

      {/* Top Metadata Strip */}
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

      {/* Bottom Track Identity */}
      <div className="relative z-10 flex items-baseline justify-between gap-2">
        <span className="font-display text-xl font-extrabold tracking-tight text-white">
          {shortName}
        </span>
        <span className="text-[11px] font-mono text-slate-300/90 truncate">{vendorLabel}</span>
      </div>
    </div>
  );
}
