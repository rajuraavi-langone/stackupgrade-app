import { HiringPartner } from '../data/instituteData';

interface PartnerLogoTileProps {
  partner: HiringPartner;
}

function renderBrandMark(id: string) {
  switch (id) {
    case 'infosys':
      return (
        <div className="flex items-start select-none" aria-hidden="true">
          <span className="font-display text-[23px] font-bold tracking-tight text-[#007CC3] leading-none">
            Infosys
          </span>
          <span className="text-[10px] font-bold text-[#007CC3] ml-0.5 leading-none">®</span>
        </div>
      );

    case 'tcs':
      return (
        <div className="flex flex-col items-center leading-none select-none" aria-hidden="true">
          <div className="flex items-center gap-1.5">
            <span className="font-display text-[24px] font-black tracking-tighter bg-gradient-to-r from-[#E11D48] via-[#7C3AED] to-[#0284C7] bg-clip-text text-transparent">
              tcs
            </span>
          </div>
          <span className="text-[7px] font-semibold tracking-[0.14em] text-[#0F172A] uppercase mt-1">
            Tata Consultancy
          </span>
        </div>
      );

    case 'wipro':
      return (
        <div className="flex items-center gap-2 select-none" aria-hidden="true">
          <svg viewBox="0 0 28 28" className="w-7 h-7 shrink-0" fill="none">
            <circle cx="14" cy="4.5" r="2.2" fill="#00A651" />
            <circle cx="21" cy="7.5" r="2.2" fill="#0095DA" />
            <circle cx="23.5" cy="14" r="2.2" fill="#6D28D9" />
            <circle cx="21" cy="20.5" r="2.2" fill="#EC4899" />
            <circle cx="14" cy="23.5" r="2.2" fill="#F59E0B" />
            <circle cx="7" cy="20.5" r="2.2" fill="#EF4444" />
            <circle cx="4.5" cy="14" r="2.2" fill="#14B8A6" />
            <circle cx="7" cy="7.5" r="2.2" fill="#2563EB" />
          </svg>
          <span className="font-display text-[20px] font-bold tracking-tight text-[#0F172A]">
            wipro
          </span>
        </div>
      );

    case 'cognizant':
      return (
        <div className="flex items-center gap-2 select-none" aria-hidden="true">
          <svg viewBox="0 0 28 24" className="w-6 h-5 shrink-0" fill="none">
            <path d="M2 12L14 2L26 12L14 22L2 12Z" fill="#0033A0" />
            <path d="M9 12L14 7.5L19 12L14 16.5L9 12Z" fill="#26EFE9" />
          </svg>
          <span className="font-display text-[17px] font-bold tracking-tight text-[#0033A0]">
            cognizant
          </span>
        </div>
      );

    case 'hcltech':
      return (
        <div className="flex flex-col items-center leading-none select-none" aria-hidden="true">
          <span className="font-display text-[20px] font-black italic tracking-tight bg-gradient-to-r from-[#5B21B6] to-[#0284C7] bg-clip-text text-transparent">
            HCLTech
          </span>
          <span className="text-[7px] font-medium text-slate-500 tracking-wider uppercase mt-1">
            Supercharging Progress
          </span>
        </div>
      );

    case 'accenture':
      return (
        <div className="flex flex-col items-start leading-none select-none" aria-hidden="true">
          <span className="text-[11px] font-black text-[#A100FF] ml-[52px] -mb-0.5">&gt;</span>
          <span className="font-display text-[20px] font-bold tracking-tight text-[#0F172A]">
            accenture
          </span>
        </div>
      );

    case 'capgemini':
      return (
        <div className="flex items-center gap-1.5 select-none" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" fill="none">
            <path
              d="M12 3C7.5 3 4 6.5 4 11C4 16 12 21 12 21C12 21 20 16 20 11C20 6.5 16.5 3 12 3Z"
              fill="#0070AD"
            />
            <path d="M8 10.5C10.5 8.5 14 9 16 11.5C14 13.5 10.5 13 8 10.5Z" fill="#12ABDB" />
          </svg>
          <span className="font-display text-[17px] font-semibold tracking-tight text-[#0070AD]">
            Capgemini
          </span>
        </div>
      );

    case 'tech-mahindra':
      return (
        <div className="flex flex-col items-start leading-none select-none" aria-hidden="true">
          <div className="flex items-baseline gap-0.5">
            <span className="font-display text-[15px] font-bold text-[#1E293B]">Tech</span>
            <span className="font-display text-[15px] font-extrabold text-[#D9232E]">Mahindra</span>
          </div>
          <div className="w-full h-[2px] bg-[#D9232E] mt-1 rounded-full" />
        </div>
      );

    case 'ibm':
      return (
        <div className="flex items-center justify-center select-none" aria-hidden="true">
          <svg viewBox="0 0 84 32" className="w-16 h-7" fill="none">
            <text
              x="42"
              y="25"
              textAnchor="middle"
              fontFamily="Georgia, serif"
              fontWeight="900"
              fontSize="28"
              letterSpacing="2"
              fill="#0F62FE"
            >
              IBM
            </text>
            <line x1="6" y1="8" x2="78" y2="8" stroke="#FFFFFF" strokeWidth="1.4" />
            <line x1="6" y1="13" x2="78" y2="13" stroke="#FFFFFF" strokeWidth="1.4" />
            <line x1="6" y1="18" x2="78" y2="18" stroke="#FFFFFF" strokeWidth="1.4" />
            <line x1="6" y1="23" x2="78" y2="23" stroke="#FFFFFF" strokeWidth="1.4" />
          </svg>
        </div>
      );

    case 'aws':
      return (
        <div className="flex flex-col items-center leading-none select-none" aria-hidden="true">
          <span className="font-display text-[22px] font-extrabold tracking-tight text-[#232F3E]">
            aws
          </span>
          <svg viewBox="0 0 56 12" className="w-11 h-2.5 -mt-0.5" fill="none">
            <path
              d="M4 3C16 10 35 10 49 3"
              stroke="#FF9900"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path d="M46 1.5L51 3L48 7" stroke="#FF9900" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      );

    case 'microsoft':
      return (
        <div className="flex items-center gap-2 select-none" aria-hidden="true">
          <svg viewBox="0 0 22 22" className="w-5 h-5 shrink-0" fill="none">
            <rect x="1" y="1" width="9" height="9" fill="#F25022" />
            <rect x="12" y="1" width="9" height="9" fill="#7FBA00" />
            <rect x="1" y="12" width="9" height="9" fill="#00A4EF" />
            <rect x="12" y="12" width="9" height="9" fill="#FFB900" />
          </svg>
          <span className="font-display text-[16px] font-semibold tracking-tight text-[#5E5E5E]">
            Microsoft
          </span>
        </div>
      );

    case 'oracle':
      return (
        <div className="flex items-center select-none" aria-hidden="true">
          <span className="font-display text-[19px] font-black tracking-[0.06em] text-[#C74634]">
            ORACLE
          </span>
        </div>
      );

    case 'sap':
      return (
        <div className="flex items-center select-none" aria-hidden="true">
          <svg viewBox="0 0 76 34" className="w-[68px] h-[30px]" fill="none">
            <polygon points="0,0 76,0 56,34 0,34" fill="#0FAAFF" />
            <text
              x="29"
              y="24"
              textAnchor="middle"
              fontFamily="sans-serif"
              fontWeight="900"
              fontSize="20"
              fill="#FFFFFF"
            >
              SAP
            </text>
          </svg>
        </div>
      );

    case 'deloitte':
      return (
        <div className="flex items-baseline select-none" aria-hidden="true">
          <span className="font-display text-[21px] font-extrabold tracking-tight text-[#0F172A]">
            Deloitte
          </span>
          <span className="w-2 h-2 rounded-full bg-[#86BC25] ml-0.5 inline-block" />
        </div>
      );

    case 'epam':
      return (
        <div className="flex items-center font-mono text-[20px] font-bold tracking-tight select-none" aria-hidden="true">
          <span className="text-[#00B4A0]">&lt;</span>
          <span className="text-[#0F172A]">epam</span>
          <span className="text-[#00B4A0]">&gt;</span>
        </div>
      );

    case 'globallogic':
      return (
        <div className="flex flex-col items-start leading-none select-none" aria-hidden="true">
          <div className="flex items-center gap-1">
            <span className="font-display text-[16px] font-bold tracking-tight text-[#0F172A]">
              Global<span className="font-normal">Logic</span>
            </span>
            <span className="w-2 h-2 rounded-full bg-[#F97316] inline-block" />
          </div>
          <span className="text-[7px] text-slate-500 mt-1">A Hitachi Group Company</span>
        </div>
      );

    case 'citrix':
      return (
        <div className="flex items-center select-none" aria-hidden="true">
          <span className="font-display text-[22px] font-bold tracking-tight text-[#0F172A]">
            citri<span className="relative">x<span className="absolute -top-0.5 right-0 w-1.5 h-1.5 rounded-full bg-[#10B981]" /></span>
          </span>
        </div>
      );

    case 'cloudify':
      return (
        <div className="flex items-center gap-2 select-none" aria-hidden="true">
          <svg viewBox="0 0 28 20" className="w-6 h-4 shrink-0" fill="none">
            <path
              d="M7 16H21C23.5 16 25.5 14 25.5 11.5C25.5 9.2 23.8 7.3 21.5 7C20.8 3.9 18 1.5 14.5 1.5C10.5 1.5 7.2 4.5 6.8 8.3C4.4 8.7 2.5 10.8 2.5 13.3C2.5 14.8 4.5 16 7 16Z"
              stroke="url(#cloudifyGrad)"
              strokeWidth="2.4"
            />
            <defs>
              <linearGradient id="cloudifyGrad" x1="2" y1="2" x2="26" y2="16">
                <stop stopColor="#22C55E" />
                <stop offset="0.5" stopColor="#F59E0B" />
                <stop offset="1" stopColor="#0EA5E9" />
              </linearGradient>
            </defs>
          </svg>
          <span className="font-display text-[17px] font-bold tracking-tight text-[#0F172A]">
            Cloudify
          </span>
        </div>
      );

    case 'quantela':
      return (
        <div className="flex items-center select-none" aria-hidden="true">
          <span className="font-display text-[19px] font-bold tracking-tight text-[#111827]">
            Quantela
          </span>
        </div>
      );

    case 'valuelabs':
      return (
        <div className="flex items-center gap-1.5 select-none" aria-hidden="true">
          <svg viewBox="0 0 24 22" className="w-5 h-5 shrink-0" fill="none">
            <path d="M2 3L12 19L22 3H16.5L12 11L7.5 3H2Z" fill="#0F766E" />
            <path d="M9.5 3L12 7.5L14.5 3H9.5Z" fill="#F59E0B" />
          </svg>
          <span className="font-display text-[16px] font-bold tracking-tight text-[#0F1E3D]">
            Value<span className="text-[#0F766E]">Labs</span>
          </span>
        </div>
      );

    case 'cigniti':
      return (
        <div className="flex items-center gap-1.5 select-none" aria-hidden="true">
          <svg viewBox="0 0 22 22" className="w-5 h-5 shrink-0" fill="none">
            <circle cx="11" cy="11" r="8" stroke="#0066B2" strokeWidth="3" strokeDasharray="36 14" />
            <circle cx="17" cy="6" r="2.2" fill="#EF4444" />
          </svg>
          <span className="font-display text-[18px] font-bold tracking-tight text-[#0066B2]">
            Cigniti
          </span>
        </div>
      );

    case 'webnox':
      return (
        <div className="flex flex-col items-start leading-none select-none" aria-hidden="true">
          <div className="flex items-center">
            <span className="font-display text-[15px] font-black text-[#10B981]">W</span>
            <span className="font-display text-[15px] font-extrabold tracking-wide text-[#1E3A8A]">
              EBNOX
            </span>
          </div>
          <span className="text-[7px] font-semibold tracking-[0.2em] text-slate-500 uppercase mt-0.5">
            Technologies
          </span>
        </div>
      );

    case 'synchronoss':
      return (
        <div className="flex items-center gap-1.5 select-none" aria-hidden="true">
          <svg viewBox="0 0 22 20" className="w-5 h-4 shrink-0" fill="none">
            <path d="M2 16L10 4L14 10L6 16H2Z" fill="#0EA5E9" />
            <path d="M10 16L16 6L20 12L14 16H10Z" fill="#0284C7" />
          </svg>
          <span className="font-display text-[15px] font-semibold tracking-tight text-[#0F172A]">
            synchronoss
          </span>
        </div>
      );

    case 'surveyheart':
      return (
        <div className="flex items-center gap-1.5 select-none" aria-hidden="true">
          <svg viewBox="0 0 20 20" className="w-4 h-4 shrink-0" fill="none">
            <circle cx="10" cy="10" r="9" fill="#0F62FE" />
            <path
              d="M10 14.2C10 14.2 5.5 11.4 5.5 8.4C5.5 7 6.6 6 7.9 6C8.8 6 9.6 6.5 10 7.3C10.4 6.5 11.2 6 12.1 6C13.4 6 14.5 7 14.5 8.4C14.5 11.4 10 14.2 10 14.2Z"
              fill="#FFFFFF"
            />
          </svg>
          <span className="font-display text-[15px] font-bold tracking-tight text-[#0F62FE]">
            SurveyHeart
          </span>
        </div>
      );

    case 'nanoheal':
      return (
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#0F172A] rounded-md select-none" aria-hidden="true">
          <svg viewBox="0 0 18 18" className="w-3.5 h-3.5 shrink-0" fill="none">
            <polygon points="9,1 16,5 16,13 9,17 2,13 2,5" stroke="#2DD4BF" strokeWidth="1.8" />
          </svg>
          <span className="font-display text-[13px] font-bold tracking-tight text-white">
            nanoheal
          </span>
        </div>
      );

    case 'benchmark':
      return (
        <div className="flex items-center gap-1.5 select-none" aria-hidden="true">
          <svg viewBox="0 0 14 14" className="w-3 h-3 shrink-0" fill="none">
            <polygon points="2,1 13,7 2,13" fill="#0284C7" />
          </svg>
          <span className="font-display text-[16px] font-bold tracking-tight text-[#0F3D6E]">
            Benchmark
          </span>
        </div>
      );

    case 'cendrol':
    default:
      return (
        <div className="flex flex-col items-center leading-none select-none" aria-hidden="true">
          <span className="font-display text-[19px] font-black tracking-tight text-[#0F172A]">
            CENDROL
          </span>
          <div className="w-16 h-[2.5px] bg-[#F59E0B] mt-1 rounded-full" />
        </div>
      );
  }
}

export function PartnerLogoTile({ partner }: PartnerLogoTileProps) {
  return (
    <div
      aria-label={partner.name}
      title={`${partner.name} — ${partner.sector}`}
      className="w-[168px] h-[82px] sm:w-[184px] sm:h-[90px] bg-white border border-slate-200/75 rounded-xl shadow-[0_2px_12px_-4px_rgba(15,23,42,0.06)] hover:shadow-[0_6px_18px_-4px_rgba(15,118,110,0.14)] hover:border-teal-200 transition-all duration-200 flex items-center justify-center px-4 shrink-0"
    >
      <span className="sr-only">{partner.name}</span>
      {renderBrandMark(partner.id)}
    </div>
  );
}
