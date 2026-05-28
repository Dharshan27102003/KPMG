import React, { useState } from 'react';
import {
  Home,
  FolderKanban,
  Users,
  BarChart3,
  Settings,
  ChevronDown,
  LogOut,
  User,
  Building
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab }) {
  const [profileOpen, setProfileOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'teams', label: 'Teams', icon: Users },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
  ];

  return (
    <aside className="w-[280px] h-[calc(100vh-48px)] bg-white border border-slate-100 rounded-[8px] flex flex-col justify-between p-6 select-none shrink-0 sticky top-6 z-30 font-manrope shadow-sm">
      {/* Top Brands & Navigation Links */}
      <div className="flex flex-col gap-8">

        {/* 1. Logo Section */}
        <div className="flex items-center gap-3 px-1">
          <div className="w-9 h-9 bg-black rounded-full flex items-center justify-center shadow-sm">
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5.5 h-5.5">
              <rect x="22" y="24" width="13" height="42" rx="6.5" fill="white" transform="rotate(-15 22 24)" />
              <rect x="42" y="28" width="13" height="42" rx="6.5" fill="white" transform="rotate(-15 42 28)" />
              <rect x="62" y="32" width="13" height="42" rx="6.5" fill="white" transform="rotate(-15 62 32)" />
              <circle cx="78" cy="72" r="6" fill="white" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight text-[#1F2937]">WorkPulse</span>
        </div>

        {/* Navigation Blocks Container */}
        <div className="flex flex-col gap-8">

          {/* 2. Primary Navigation */}
          <div className="flex flex-col gap-2">
            <p className="px-3 text-[12px] font-medium tracking-wider uppercase text-slate-400">Menu</p>
            <nav className="flex flex-col gap-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center gap-3.5 px-4 py-3 rounded-[4px] text-[15px] w-full text-left transition-all duration-200 relative group ${isActive
                      ? 'bg-[#EDF5FF] text-[#2563EB] font-semibold'
                      : 'text-[#6B7280] hover:text-[#1F2937] hover:bg-slate-50/70 font-medium'
                      }`}
                  >
                    {/* Subtle Inner Left Highlight indicator */}
                    {isActive && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4.5 bg-[#2563EB] rounded-r-md" />
                    )}
                    <Icon className={`w-[18px] h-[18px] transition-colors duration-200 stroke-[2px] ${isActive ? 'text-[#2563EB]' : 'text-[#6B7280] group-hover:text-[#1F2937]'
                      }`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* 3. Secondary Navigation */}
          <div className="flex flex-col gap-2">
            <p className="px-3 text-[12px] font-medium tracking-wider uppercase text-slate-400">General</p>
            <button
              onClick={() => setActiveTab('settings')}
              className={`flex items-center gap-3.5 px-4 py-3 rounded-[4px] text-[15px] w-full text-left transition-all duration-200 relative group ${activeTab === 'settings'
                ? 'bg-[#EDF5FF] text-[#2563EB] font-semibold'
                : 'text-[#6B7280] hover:text-[#1F2937] hover:bg-slate-50/70 font-medium'
                }`}
            >
              {activeTab === 'settings' && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4.5 bg-[#2563EB] rounded-r-md" />
              )}
              <Settings className={`w-[18px] h-[18px] transition-colors duration-200 stroke-[2px] ${activeTab === 'settings' ? 'text-[#2563EB]' : 'text-[#6B7280] group-hover:text-[#1F2937]'
                }`} />
              <span>Settings</span>
            </button>
          </div>

        </div>
      </div>

      {/* 4. Bottom Profile Section */}
      <div className="relative">
        {/* Dropdown Menu Popup */}
        {profileOpen && (
          <div className="absolute bottom-full left-0 w-full mb-3 bg-white rounded-[4px] border border-slate-100 shadow-lg p-2 flex flex-col gap-1.5 animate-in fade-in slide-in-from-bottom-2 duration-200 z-40">
            <button className="flex items-center gap-2.5 px-3 py-2 text-[13px] font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-[4px] w-full text-left transition-colors cursor-pointer">
              <User className="w-4 h-4 text-slate-400" />
              <span>My Profile</span>
            </button>
            <button className="flex items-center gap-2.5 px-3 py-2 text-[13px] font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-[4px] w-full text-left transition-colors cursor-pointer">
              <Building className="w-4 h-4 text-slate-400" />
              <span>Workspace Settings</span>
            </button>
            <div className="h-px bg-slate-100 my-1 mx-1.5"></div>
            <button className="flex items-center gap-2.5 px-3 py-2 text-[13px] font-medium text-[#DC2626] hover:bg-red-50/50 rounded-[4px] w-full text-left transition-colors cursor-pointer">
              <LogOut className="w-4 h-4 text-[#DC2626]" />
              <span>Log Out</span>
            </button>
          </div>
        )}

        {/* Integrated Profile Button */}
        <button
          onClick={() => setProfileOpen(!profileOpen)}
          className={`flex items-center justify-between p-3.5 rounded-[4px] w-full text-left transition-all duration-200 group border border-slate-50 hover:border-slate-100 ${profileOpen
            ? 'bg-slate-50 border-slate-200/60'
            : 'hover:bg-slate-50/70 bg-white'
            }`}
        >
          <div className="flex items-center gap-3">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256&h=256"
              alt="Baladitya"
              className="w-10 h-10 rounded-full object-cover border border-slate-100"
            />
            <div className="flex flex-col">
              <span className="text-[14px] font-bold text-slate-800 leading-tight mb-0.5 group-hover:text-slate-950">Baladitya</span>
              <span className="text-[12px] text-slate-400 font-semibold leading-none overflow-hidden text-ellipsis whitespace-nowrap max-w-[130px]">Baladitya@kpmg.com</span>
            </div>
          </div>
          <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${profileOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>
    </aside>
  );
}
