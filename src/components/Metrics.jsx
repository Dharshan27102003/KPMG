import React from 'react';
import { Users, UserRoundX, FileClock, Sparkles, TrendingDown } from 'lucide-react';

function MetricCard({ title, value, description, icon: Icon, footnoteIcon: FootnoteIcon, variant }) {
  // Theme styling declarations
  let bgClass = 'bg-[#FFF] border-slate-100';
  let iconBgClass = 'bg-slate-50 border-slate-100/50 text-[#1F2937]';
  let footnoteColorClass = 'text-[#6B7280]';
  
  // Decorative SVG settings (directly using paths from provided card mockup)
  let svgColor = '#303030';
  let svgOpacity = '0.04';

  if (variant === 'warning') {
    bgClass = 'bg-[#FFF7ED] border-[#FBE3B8]/60';
    iconBgClass = 'bg-[#F59E0B]/10 border-[#F59E0B]/20 text-[#F59E0B]';
    footnoteColorClass = 'text-[#B45309]';
    svgColor = '#D97706';
    svgOpacity = '0.08';
  } else if (variant === 'danger') {
    bgClass = 'bg-[#FEF2F2] border-[#FECACA]/60';
    iconBgClass = 'bg-[#DC2626]/10 border-[#DC2626]/20 text-[#DC2626]';
    footnoteColorClass = 'text-[#B91C1C]';
    svgColor = '#DC2626';
    svgOpacity = '0.08';
  }

  return (
    <div className={`relative overflow-hidden rounded-[20px] border p-6 flex flex-col justify-between min-h-[189px] ${bgClass} transition-all duration-200 hover:translate-y-[-4px] hover:shadow-[0_8px_30px_rgba(0,0,0,0.02)] group select-none`}>
      
      {/* Decorative exact SVG wave background */}
      <svg 
        width="322" 
        height="189" 
        viewBox="0 0 322 189" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        className="absolute right-0 top-0 pointer-events-none select-none z-0 transition-transform duration-300 group-hover:scale-[1.03] origin-top-right"
      >
        <g clipPath="url(#clip0_metric_card)">
          <path 
            d="M222.089 -121.819C240.763 -132.6 264.622 -126.639 276.031 -108.342L371.725 45.1261C388.889 72.6528 367.87 108.088 335.484 106.224L259.822 101.87C246.372 101.096 234.216 93.6036 227.48 81.9363L157.903 -38.5732C146.858 -57.7049 153.413 -82.1685 172.544 -93.2142L222.089 -121.819Z" 
            fill={svgColor} 
            fillOpacity={svgOpacity}
          />
          <path 
            d="M236.417 -141.709C255.091 -152.491 278.95 -146.53 290.359 -128.233L386.053 25.2355C403.217 52.7622 382.199 88.1975 349.813 86.3338L274.151 81.9796C260.701 81.2056 248.544 73.713 241.808 62.0457L172.231 -58.4638C161.186 -77.5955 167.741 -102.059 186.872 -113.105L236.417 -141.709Z" 
            fill={svgColor} 
            fillOpacity={svgOpacity}
          />
        </g>
        <defs>
          <clipPath id="clip0_metric_card">
            <rect width="322" height="189" fill="none"/>
          </clipPath>
        </defs>
      </svg>

      {/* Internal Content (structured relative to sit above SVG) */}
      <div className="flex flex-col h-full justify-between z-10 relative">
        {/* Top Row: Title + Icon */}
        <div className="flex justify-between items-center">
          <span className="text-[18px] font-semibold text-[#1F2937] font-manrope">
            {title}
          </span>
          {/* Small rounded icon container (36px, rounded-xl) */}
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center border ${iconBgClass}`}>
            <Icon className="w-5 h-5 stroke-[2px]" />
          </div>
        </div>

        {/* Middle Row: Large Metric Number */}
        <div className="my-2">
          <span className="text-[32px] font-semibold text-[#1F2937] font-manrope leading-none">
            {value}
          </span>
        </div>

        {/* Bottom Row: Supporting Operational Insight */}
        <div className={`flex items-center gap-2 text-[13px] font-medium font-manrope border-t pt-3.5 border-slate-100 ${footnoteColorClass}`}>
          <FootnoteIcon className="w-4 h-4 shrink-0 stroke-[2px]" />
          <span className="leading-snug">{description}</span>
        </div>
      </div>
      
    </div>
  );
}

export default function Metrics({ data }) {
  const totalCount = data?.totalEmployees ?? 123;
  const overloadedCount = data?.overloadedEmployees ?? 3;
  const pendingApprovalsCount = data?.pendingApprovals ?? 8;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
      <MetricCard
        title="Total Employees"
        value={totalCount}
        description="Present - 120, On leave -1, Yet to log in - 2"
        icon={Users}
        footnoteIcon={Sparkles}
        variant="neutral"
      />
      <MetricCard
        title="Overloaded Employees"
        value={overloadedCount}
        description="Design team has most overloaded people."
        icon={UserRoundX}
        footnoteIcon={TrendingDown}
        variant="warning"
      />
      <MetricCard
        title="Pending Approvals"
        value={pendingApprovalsCount}
        description="1 Approval has been blocking the task flow"
        icon={FileClock}
        footnoteIcon={TrendingDown}
        variant="danger"
      />
    </div>
  );
}
