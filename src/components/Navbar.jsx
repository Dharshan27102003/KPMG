import React, { useState, useEffect } from 'react';
import { Search, Bell } from 'lucide-react';

export default function Navbar({ searchValue, setSearchValue }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Format date like "Wed, 11 May"
  const formatDate = (date) => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    const dayName = days[date.getDay()];
    const day = date.getDate();
    const monthName = months[date.getMonth()];
    
    return `${dayName}, ${day} ${monthName}`;
  };

  // Format time like "12:04:02 PM"
  const formatTime = (date) => {
    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    const formattedHours = hours.toString().padStart(2, '0');
    return `${formattedHours}:${minutes}:${seconds} ${ampm}`;
  };

  return (
    <header className="flex items-center justify-between w-full h-12 select-none bg-transparent">
      {/* Search Input Container */}
      <div className="relative w-[540px] flex items-center bg-white border border-slate-100 rounded-[4px] px-6 py-3 shadow-[0_2px_8px_rgba(0,0,0,0.01)]">
        <Search className="w-6 h-6 text-slate-400 shrink-0" />
        <input
          type="text"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder="Find Teams, Tasks, Projects...."
          className="flex-1 ml-4 bg-transparent border-none text-[14px] font-normal text-slate-800 placeholder-slate-400 focus:outline-none font-manrope leading-none"
        />
      </div>

      {/* Right Side: Clock & Notifications */}
      <div className="flex items-center gap-6 h-12 shrink-0">
        {/* Left Divider */}
        <div className="w-[1px] h-8 bg-slate-200"></div>

        {/* Clock/Date display */}
        <div className="flex flex-col items-center justify-center gap-0.5">
          <span className="text-[16px] font-semibold text-[#1F2937] leading-none tracking-tight">
            {formatTime(time)}
          </span>
          <span className="text-[14px] font-normal text-[#6B7280] leading-none">
            {formatDate(time)}
          </span>
        </div>

        {/* Right Divider */}
        <div className="w-[1px] h-8 bg-slate-200"></div>

        {/* Notifications Bell */}
        <button className="relative p-3 bg-white border border-slate-100 hover:border-slate-200 rounded-[4px] flex items-center justify-center transition-all duration-200 hover:bg-slate-50 shadow-[0_2px_8px_rgba(0,0,0,0.01)] group cursor-pointer shrink-0">
          <Bell className="w-6 h-6 text-slate-700 group-hover:text-slate-900 transition-colors" />
          {/* Notification Badge Dot */}
          <span className="absolute top-[10px] right-[10px] w-2 h-2 bg-[#DC2626] rounded-full border border-white"></span>
        </button>
      </div>
    </header>
  );
}
