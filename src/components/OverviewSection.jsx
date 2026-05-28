import React, { useState } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceDot
} from 'recharts';
import { Folder, ChevronDown, Calendar, Users, User, CheckSquare } from 'lucide-react';

// Mock chart data for different teams and members
const chartDataOptions = {
  'Design Team': {
    'Dharshan': [
      { month: 'Feb', value: 80, tasks: 32, rate: 85, diff: '+4%' },
      { month: 'Mar', value: 40, tasks: 18, rate: 45, diff: '-12%' },
      { month: 'Apr', value: 35, tasks: 15, rate: 38, diff: '-8%' },
      { month: 'May', value: 33, tasks: 25, rate: 27, diff: '-8%' }, // Active/May point from screenshot
      { month: 'Jun', value: 20, tasks: 10, rate: 22, diff: '-5%' },
      { month: 'Jul', value: 35, tasks: 16, rate: 40, diff: '+15%' },
    ],
    'Baladitya': [
      { month: 'Feb', value: 70, tasks: 28, rate: 75, diff: '+2%' },
      { month: 'Mar', value: 55, tasks: 22, rate: 60, diff: '-5%' },
      { month: 'Apr', value: 60, tasks: 24, rate: 65, diff: '+5%' },
      { month: 'May', value: 50, tasks: 20, rate: 55, diff: '-10%' },
      { month: 'Jun', value: 45, tasks: 18, rate: 48, diff: '-7%' },
      { month: 'Jul', value: 65, tasks: 26, rate: 70, diff: '+22%' },
    ]
  },
  'Engineering Team': {
    'All Members': [
      { month: 'Feb', value: 85, tasks: 120, rate: 90, diff: '+12%' },
      { month: 'Mar', value: 75, tasks: 105, rate: 82, diff: '-8%' },
      { month: 'Apr', value: 80, tasks: 112, rate: 86, diff: '+4%' },
      { month: 'May', value: 78, tasks: 108, rate: 84, diff: '-2%' },
      { month: 'Jun', value: 70, tasks: 98, rate: 78, diff: '-6%' },
      { month: 'Jul', value: 90, tasks: 130, rate: 94, diff: '+16%' },
    ]
  }
};

// Configuration for Overview panel states (Projects vs Tasks)
const overviewConfig = {
  Projects: {
    total: 48,
    label: 'Projects',
    icon: Folder,
    items: [
      { label: 'On track', count: 30, colorClass: 'bg-brand-green' },
      { label: 'Behind', count: 10, colorClass: 'bg-[#F59E0B]' },
      { label: 'Blocked', count: 8, colorClass: 'bg-slate-400' }
    ]
  },
  Tasks: {
    total: 123,
    label: 'Tasks',
    icon: CheckSquare,
    items: [
      { label: 'Completed', count: 90, colorClass: 'bg-brand-green' },
      { label: 'In progress', count: 25, colorClass: 'bg-[#F59E0B]' },
      { label: 'Pending', count: 8, colorClass: 'bg-slate-400' }
    ]
  }
};

export default function OverviewSection() {
  const [projectDropdownOpen, setProjectDropdownOpen] = useState(false);
  const [teamDropdownOpen, setTeamDropdownOpen] = useState(false);
  const [memberDropdownOpen, setMemberDropdownOpen] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState('Projects'); // 'Projects' or 'Tasks'
  const [selectedTeam, setSelectedTeam] = useState('Design Team');
  const [selectedMember, setSelectedMember] = useState('Dharshan');

  // Handle active data based on selection
  const currentTeamData = chartDataOptions[selectedTeam] || chartDataOptions['Design Team'];
  const currentData = currentTeamData[selectedMember] || Object.values(currentTeamData)[0] || [];

  const activeOverviewData = overviewConfig[selectedCategory];
  const SelectedIcon = activeOverviewData.icon;

  // Custom tooltips to match screenshot styling
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white border border-slate-100 rounded-2xl p-4 shadow-xl select-none min-w-[210px] animate-in fade-in zoom-in-95 duration-100">
          <div className="flex flex-col gap-1.5 text-[12px] font-manrope">
            <div className="text-slate-500 font-medium">
              Task handled : <span className="font-semibold text-slate-800">{data.tasks}</span>
            </div>
            <div className="text-slate-500 font-medium">
              Average Completion rate : <span className="font-semibold text-brand-blue">{data.rate}%</span>
            </div>
            <div className="flex items-center gap-1 mt-1 text-[#F59E0B] font-bold text-[11px]">
              <span>↓ {data.diff.replace('-', '')} compared to February</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-[24px] select-none">
      
      {/* LEFT PANEL - Project/Task Overview */}
      <div className="lg:col-span-4 bg-white border border-slate-100 rounded-card p-6 flex flex-col gap-6 min-h-[360px] relative">
        {/* Header */}
        <div className="flex justify-between items-center relative z-10 w-full">
          <h3 className="text-[18px] font-semibold text-brand-textPrimary font-manrope">Overview</h3>
          
          <div className="relative">
            <button 
              onClick={() => setProjectDropdownOpen(!projectDropdownOpen)}
              className="flex items-center justify-between gap-2 px-3.5 py-2 border border-slate-100 hover:border-slate-200 rounded-[4px] text-[12px] font-medium text-slate-600 bg-white hover:bg-slate-50 transition-colors w-[120px]"
            >
              <div className="flex items-center gap-1.5 shrink-0">
                <SelectedIcon className="w-3.5 h-3.5 text-slate-400" />
                <span>{selectedCategory}</span>
              </div>
              <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${projectDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {projectDropdownOpen && (
              <div className="absolute right-0 mt-1.5 w-36 bg-white border border-slate-100 rounded-[4px] shadow-lg p-1.5 flex flex-col gap-0.5 z-20 animate-in fade-in zoom-in-95 duration-100">
                {Object.keys(overviewConfig).map((cat) => {
                  const CatIcon = overviewConfig[cat].icon;
                  return (
                    <button
                      key={cat}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setProjectDropdownOpen(false);
                      }}
                      className={`flex items-center gap-2 px-3 py-2 text-[12px] font-medium text-left rounded-[4px] transition-colors ${
                        selectedCategory === cat ? 'bg-[#EDF5FF] text-brand-blue' : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <CatIcon className="w-3.5 h-3.5 text-slate-400" />
                      <span>{cat}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Total Display */}
        <div className="flex items-baseline gap-1.5 w-full">
          <span className="text-[32px] font-semibold text-brand-textPrimary tracking-tight leading-none font-manrope">
            {activeOverviewData.total}
          </span>
          <span className="text-[13px] text-slate-500 font-medium font-manrope">
            {activeOverviewData.label}
          </span>
        </div>

        {/* Custom Segmented Progress bars */}
        <div className="flex flex-col gap-4 w-full">
          {activeOverviewData.items.map((item, index) => {
            const percentage = Math.round((item.count / activeOverviewData.total) * 100);
            return (
              <div key={index} className="flex flex-col gap-2 w-full">
                <div className="flex items-center justify-between text-[12px]">
                  <div className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${item.colorClass}`}></div>
                    <span className="text-slate-700 font-medium font-manrope">
                      {item.label} - {item.count}
                    </span>
                  </div>
                </div>
                {/* Proportional Bar */}
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${item.colorClass} transition-all duration-500`} 
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* RIGHT PANEL - Productivity Timeline Chart */}
      <div className="lg:col-span-8 bg-white border border-slate-100 rounded-card p-[24px] flex flex-col justify-between min-h-[360px]">
        {/* Header containing selectors */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-[18px] font-semibold text-brand-textPrimary font-manrope">Productivity Timeline</h3>
          
          <div className="flex items-center gap-3">
            {/* Team Dropdown */}
            <div className="relative">
              <button 
                onClick={() => {
                  setTeamDropdownOpen(!teamDropdownOpen);
                  setMemberDropdownOpen(false);
                }}
                className="flex items-center gap-2 px-3 py-1.5 border border-slate-100 hover:border-slate-200 rounded-[4px] text-[12px] font-medium text-slate-600 bg-white hover:bg-slate-50 transition-colors"
              >
                <Users className="w-3.5 h-3.5 text-slate-400" />
                <span>{selectedTeam}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${teamDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {teamDropdownOpen && (
                <div className="absolute right-0 mt-1.5 w-44 bg-white border border-slate-100 rounded-[4px] shadow-lg p-1.5 flex flex-col gap-0.5 z-20 animate-in fade-in slide-in-from-top-1 duration-150">
                  {Object.keys(chartDataOptions).map((team) => (
                    <button
                      key={team}
                      onClick={() => {
                        setSelectedTeam(team);
                        const initialMember = Object.keys(chartDataOptions[team])[0];
                        setSelectedMember(initialMember);
                        setTeamDropdownOpen(false);
                      }}
                      className={`px-3 py-2 text-[12px] font-medium text-left rounded-[4px] transition-colors ${
                        selectedTeam === team ? 'bg-[#EDF5FF] text-brand-blue' : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {team}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Member Dropdown */}
            <div className="relative">
              <button 
                onClick={() => {
                  setMemberDropdownOpen(!memberDropdownOpen);
                  setTeamDropdownOpen(false);
                }}
                className="flex items-center gap-2 px-3 py-1.5 border border-slate-100 hover:border-slate-200 rounded-[4px] text-[12px] font-medium text-slate-600 bg-white hover:bg-slate-50 transition-colors"
              >
                <User className="w-3.5 h-3.5 text-slate-400" />
                <span>{selectedMember}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${memberDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {memberDropdownOpen && (
                <div className="absolute right-0 mt-1.5 w-40 bg-white border border-slate-100 rounded-[4px] shadow-lg p-1.5 flex flex-col gap-0.5 z-20 animate-in fade-in slide-in-from-top-1 duration-150">
                  {Object.keys(chartDataOptions[selectedTeam]).map((member) => (
                    <button
                      key={member}
                      onClick={() => {
                        setSelectedMember(member);
                        setMemberDropdownOpen(false);
                      }}
                      className={`px-3 py-2 text-[12px] font-medium text-left rounded-[4px] transition-colors ${
                        selectedMember === member ? 'bg-[#EDF5FF] text-brand-blue' : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {member}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Recharts Area Chart */}
        <div className="w-full h-[240px] mt-4 relative">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart 
              data={currentData}
              margin={{ top: 15, right: 15, left: -20, bottom: 0 }}
            >
              {/* Define subtle gradient fill */}
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.12}/>
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0.005}/>
                </linearGradient>
              </defs>

              {/* Cartesian Grid - light horizontal lines only */}
              <CartesianGrid 
                vertical={false} 
                stroke="#F1F5F9" 
                strokeDasharray="4 4" 
              />

              <XAxis 
                dataKey="month" 
                tickLine={false} 
                axisLine={false}
                tick={{ fill: '#94A3B8', fontSize: 11, fontWeight: 500 }}
                dy={10}
              />

              <YAxis 
                tickLine={false} 
                axisLine={false}
                tick={{ fill: '#94A3B8', fontSize: 11, fontWeight: 500 }}
                tickFormatter={(value) => `${value}%`}
                domain={[0, 100]}
                ticks={[0, 25, 50, 75, 100]}
                dx={-10}
              />

              {/* Custom HTML Tooltip */}
              <Tooltip 
                content={<CustomTooltip />} 
                cursor={{ stroke: '#2563EB', strokeWidth: 1.5, strokeDasharray: '4 4' }} 
              />

              {/* Smooth curve Area */}
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#2563EB" 
                strokeWidth={2} 
                fillOpacity={1} 
                fill="url(#chartGradient)"
                activeDot={{ 
                  r: 6, 
                  fill: '#2563EB', 
                  stroke: '#FFFFFF', 
                  strokeWidth: 2, 
                  style: { filter: 'drop-shadow(0px 2px 4px rgba(37,99,235,0.3))' }
                }}
                dot={{ 
                  r: 4, 
                  fill: '#FFFFFF', 
                  stroke: '#CBD5E1', 
                  strokeWidth: 2 
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

      </div>

    </div>
  );
}
