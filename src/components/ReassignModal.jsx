import React, { useState, useMemo, useEffect, useRef } from 'react';
import { X, Search, ChevronDown, Calendar, Sparkles } from 'lucide-react';

// --- SUBCOMPONENT: CAPACITY INDICATOR PILL ---
function CapacityIndicator({ pct }) {
  let colorClass = 'text-[#DC2626]'; // Red (80%+)
  if (pct < 50) {
    colorClass = 'text-[#16A34A]'; // Green (20-50%)
  } else if (pct < 80) {
    colorClass = 'text-[#D97706]'; // Amber (50-80%)
  }

  return (
    <span className={`text-[12.5px] font-bold ${colorClass}`}>
      {pct}% Capacity
    </span>
  );
}

// --- MAIN REASSIGN MODAL ---
export default function ReassignModal({ task, sourceEmployee, employees, onConfirm, onClose }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [priorityDropdownOpen, setPriorityDropdownOpen] = useState(false);
  const [selectedTarget, setSelectedTarget] = useState(null);
  const [priority, setPriority] = useState(task?.priority || 'Set Priority');
  const [deadline, setDeadline] = useState('');

  const dropdownRef = useRef(null);
  const priorityRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
      if (priorityRef.current && !priorityRef.current.contains(event.target)) {
        setPriorityDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 1. Filter candidates (exclude source employee)
  const candidates = useMemo(() => {
    return employees.filter(emp => emp.id !== sourceEmployee.id);
  }, [employees, sourceEmployee]);

  // 2. Identify the best-fit employee (lowest capacity index, not overloaded)
  const bestFitEmployee = useMemo(() => {
    return candidates.reduce((best, current) => {
      const currentCap = (current.activeHrs / current.limitHrs) * 100;
      const bestCap = best ? (best.activeHrs / best.limitHrs) * 100 : Infinity;
      if (currentCap >= 110) return best; // Skip overloaded ones
      return currentCap < bestCap ? current : best;
    }, null);
  }, [candidates]);

  // 3. Search and filter candidates
  const filteredCandidates = useMemo(() => {
    if (!searchQuery) return candidates;
    const q = searchQuery.toLowerCase();
    return candidates.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.role.toLowerCase().includes(q)
    );
  }, [candidates, searchQuery]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedTarget) return;

    // Format deadline to human readable date if not empty
    let formattedDeadline = task?.due || 'Today';
    if (deadline) {
      const dateObj = new Date(deadline);
      formattedDeadline = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }

    onConfirm(selectedTarget.id, priority === 'Set Priority' ? 'Medium' : priority, formattedDeadline);
  };

  // Close modal on ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // availability state computation
  const availabilityState = useMemo(() => {
    if (!selectedTarget) return '';
    const pct = Math.round((selectedTarget.activeHrs / selectedTarget.limitHrs) * 100);
    if (pct < 70) return 'Available';
    if (pct < 100) return 'Moderate';
    return 'Overloaded';
  }, [selectedTarget]);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 select-none">
      {/* Backdrop overlay */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/20 backdrop-blur-[2px] transition-opacity duration-300 animate-in fade-in"
      />

      {/* Centered Modal Card Container */}
      <div className="relative w-full max-w-[420px] bg-white rounded-2xl border-b border-slate-100 shadow-2xl overflow-visible z-10 animate-in fade-in zoom-in-95 duration-250 flex flex-col font-manrope">

        {/* Header */}
        <div className="px-6 py-5 rounded-2xl border-b border-slate-100 flex justify-between items-center bg-[#FFF]">
          <h3 className="text-[17px] font-bold text-slate-800">Assign Task to</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg border border-slate-100 hover:border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-600 bg-[#FFF] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5 overflow-visible">

          {/* SECTION 1: Target Assignee Dropdown */}
          <div className="flex flex-col gap-1.5 relative" ref={dropdownRef}>
            <label className="text-[12px] font-bold text-slate-500">Employee</label>

            {/* Custom Dropdown Trigger */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="w-full h-11 border border-slate-200 hover:border-slate-300 rounded-[8px] px-4 flex items-center justify-between text-left bg-white transition-colors text-[13.5px] cursor-pointer"
              >
                {selectedTarget ? (
                  <div className="flex items-center justify-between w-full pr-1">
                    <div className="flex items-center gap-2">
                      <img src={selectedTarget.avatar} alt={selectedTarget.name} className="w-6 h-6 rounded-full object-cover border border-slate-100 shrink-0" />
                      <span className="font-bold text-slate-800">{selectedTarget.name}</span>
                      <span className="text-slate-400 text-[11.5px] font-semibold truncate max-w-[120px]">- {selectedTarget.role}</span>

                      {/* Availability state badge inside the select field */}
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${availabilityState === 'Available' ? 'bg-emerald-50 text-[#16A34A]' : availabilityState === 'Moderate' ? 'bg-amber-50 text-[#D97706]' : 'bg-red-50 text-[#DC2626]'
                        }`}>
                        {availabilityState}
                      </span>
                    </div>
                  </div>
                ) : (
                  <span className="text-slate-400 font-medium">Select an Employee</span>
                )}
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Options Popup */}
              {dropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-slate-200 shadow-2xl rounded-lg p-2 flex flex-col gap-1 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  {/* Dropdown Header Label */}
                  <div className="px-2 py-1 text-[11.5px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-50 pb-1.5">
                    Choose an employee
                  </div>

                  {/* Search Bar Input */}
                  <div className="relative my-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search employee..."
                      className="w-full h-9 bg-slate-50 border border-slate-100 rounded-md pl-9 pr-3 text-[12px] placeholder-slate-400 focus:outline-none focus:bg-white focus:border-brand-blue/30 focus:ring-1 focus:ring-brand-blue/5"
                    />
                  </div>

                  {/* Candidates List wrapper */}
                  <div className="max-h-48 overflow-y-auto flex flex-col gap-0.5 pr-0.5">
                    {filteredCandidates.map((emp) => {
                      const capacity = Math.round((emp.activeHrs / emp.limitHrs) * 100);
                      const isOverloaded = capacity >= 110;
                      const isBest = bestFitEmployee && bestFitEmployee.id === emp.id;

                      return (
                        <button
                          key={emp.id}
                          type="button"
                          disabled={isOverloaded}
                          onClick={() => {
                            setSelectedTarget(emp);
                            setDropdownOpen(false);
                          }}
                          className={`flex items-center justify-between p-2.5 rounded-md text-left transition-colors w-full ${isOverloaded
                            ? 'opacity-40 cursor-not-allowed bg-slate-50/30'
                            : selectedTarget?.id === emp.id
                              ? 'bg-[#EDF5FF] text-brand-blue'
                              : 'hover:bg-slate-50 text-slate-700'
                            }`}
                        >
                          <div className="flex items-center gap-2">
                            <img src={emp.avatar} alt={emp.name} className="w-6 h-6 rounded-full object-cover border border-slate-100 shrink-0" />
                            <div className="flex flex-col truncate">
                              <div className="flex items-center gap-1.5">
                                <span className="text-[12.5px] font-bold text-slate-800">{emp.name}</span>
                                {isBest && (
                                  <span className="flex items-center gap-0.5 bg-emerald-50 text-[#16A34A] border border-emerald-100/50 text-[9px] font-bold px-1.5 py-0.2 rounded">
                                    <Sparkles className="w-2.5 h-2.5" />
                                    <span>Recommended</span>
                                  </span>
                                )}
                              </div>
                              <span className="text-[10px] text-slate-400 truncate leading-none mt-0.5 font-semibold">{emp.role}</span>
                            </div>
                          </div>

                          {/* Capacity Percentage styled semantically on the right */}
                          <div className="shrink-0 pl-2">
                            <CapacityIndicator pct={capacity} />
                          </div>
                        </button>
                      );
                    })}
                    {filteredCandidates.length === 0 && (
                      <span className="text-[11.5px] text-slate-400 text-center py-4 font-medium">No candidates found</span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* SECTION 2: Priority dropdown */}
          <div className="flex flex-col gap-1.5 relative" ref={priorityRef}>
            <label className="text-[12px] font-bold text-slate-500">Priority</label>
            <div className="relative">
              <button
                type="button"
                onClick={() => setPriorityDropdownOpen(!priorityDropdownOpen)}
                className="w-full h-11 border border-slate-200 hover:border-slate-300 rounded-[8px] px-4 flex items-center justify-between text-left bg-white transition-colors text-[13.5px] cursor-pointer"
              >
                <span className={priority === 'Set Priority' ? 'text-slate-400' : 'text-slate-800 font-bold'}>
                  {priority}
                </span>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${priorityDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {priorityDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-slate-200 shadow-2xl rounded-lg p-1 flex flex-col gap-0.5 z-40 animate-in fade-in slide-in-from-top-2 duration-150">
                  {['Low', 'Medium', 'High'].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => {
                        setPriority(p);
                        setPriorityDropdownOpen(false);
                      }}
                      className={`text-left px-3 py-2.5 rounded-md text-[12px] font-bold transition-colors cursor-pointer ${priority === p ? 'bg-[#EDF5FF] text-brand-blue' : 'hover:bg-slate-50 text-slate-700'
                        }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* SECTION 3: Date Picker */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-bold text-slate-500">Deadline</label>
            <div className="relative">
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                required
                className="w-full h-11 border border-slate-200 hover:border-slate-300 rounded-[8px] px-4 pr-4 text-[13.5px] font-bold text-slate-800 bg-white focus:outline-none focus:border-slate-300 transition-colors"
                placeholder="Set Deadline"
              />
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div className="flex items-center gap-3 mt-4 pt-4 border-t border-slate-50">
            {/* Cancel: ghost style */}
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-11 bg-transparent hover:bg-slate-50 text-slate-600 hover:text-slate-800 rounded-[8px] text-[13.5px] font-bold transition-colors cursor-pointer focus:outline-none"
            >
              Cancel
            </button>
            {/* Assign: primary filled blue */}
            <button
              type="submit"
              disabled={!selectedTarget}
              className={`flex-1 h-11 text-white rounded-[8px] text-[13.5px] font-bold shadow-sm transition-all flex items-center justify-center focus:outline-none ${selectedTarget
                ? 'bg-brand-blue hover:bg-brand-blue/90 cursor-pointer'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
            >
              Assign
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
