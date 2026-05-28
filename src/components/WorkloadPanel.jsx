import React, { useState, useMemo, useEffect } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, SlidersHorizontal } from 'lucide-react';
import ApprovalTable from './ApprovalTable';

// --- CAPACITY STATE TEXT INDICATOR ---
function CapacityIndicator({ state }) {
  let stateColor = 'text-[#D97706]'; // Amber (Normal)
  if (state === 'At Risk') {
    stateColor = 'text-[#DC2626]'; // Red
  } else if (state === 'Low' || state === 'Healthy') {
    stateColor = 'text-[#16A34A]'; // Green
  }

  return (
    <span className={`text-[14px] font-medium ${stateColor} font-manrope select-none`}>
      {state}
    </span>
  );
}

// --- SINGLE EMPLOYEE ROW ---
function EmployeeRow({ emp, onReview }) {
  const pct = Math.round((emp.activeHrs / emp.limitHrs) * 100);

  return (
    <tr className="group hover:bg-slate-50/40 transition-colors duration-150 border-b border-slate-100/50 last:border-b-0">
      {/* Employee Cell */}
      <td className="py-3 pl-4">
        <div className="flex items-center gap-3">
          <img
            src={emp.avatar}
            alt={emp.name}
            className="w-10 h-10 rounded-full object-cover border border-slate-100"
          />
          <div className="flex flex-col">
            <span className="text-[14px] font-semibold text-[#1F2937] leading-tight mb-0.5 group-hover:text-slate-950 transition-colors">
              {emp.name}
            </span>
            <span className="text-[12px] text-[#6B7280] font-normal leading-none font-manrope">
              {emp.role}
            </span>
          </div>
        </div>
      </td>

      {/* Active Workload Cell */}
      <td className="py-3">
        <div className="flex flex-col">
          <span className="text-[14px] font-medium text-[#1F2937] leading-tight mb-0.5 font-manrope">
            {emp.activeHrs} hrs / {emp.limitHrs} hrs
          </span>
          <span className="text-[12px] text-[#6B7280] font-normal leading-none font-manrope">
            {emp.tasksCount} Active Tasks
          </span>
        </div>
      </td>

      {/* Workload Percentage Cell */}
      <td className="py-3">
        <span className="text-[14px] font-medium text-[#1F2937] font-manrope">
          {pct}%
        </span>
      </td>

      {/* Workload State Cell */}
      <td className="py-3">
        <CapacityIndicator state={emp.state} />
      </td>

      {/* Action Cell */}
      <td className="py-3 text-right pr-4">
        <button
          onClick={() => onReview(emp)}
          className="px-3.5 py-1.5 bg-[#EDF5FF] hover:bg-[#EDF5FF]/80 text-[#2563EB] rounded-[4px] text-[14px] font-medium transition-all duration-150 focus:outline-none cursor-pointer"
        >
          Review
        </button>
      </td>
    </tr>
  );
}

// --- WORKLOAD TABLE ---
function WorkloadTable({ paginatedWorkload, onReview }) {
  return (
    <table className="w-full text-left border-collapse">
      <thead>
        <tr className="text-[14px] font-medium text-[#1F2937] select-none font-manrope">
          <th className="py-2 pl-4 font-medium bg-[#EDF5FF] rounded-l-[4px]">Employee</th>
          <th className="py-2 font-medium bg-[#EDF5FF]">Active workload</th>
          <th className="py-2 font-medium bg-[#EDF5FF]">Workload percentage</th>
          <th className="py-2 font-medium bg-[#EDF5FF]">Workload state</th>
          <th className="py-2 text-right pr-12 font-medium bg-[#EDF5FF] rounded-r-[4px]">Action</th>
        </tr>
      </thead>
      <tbody>
        {paginatedWorkload.length > 0 ? (
          paginatedWorkload.map((emp) => (
            <EmployeeRow key={emp.id} emp={emp} onReview={onReview} />
          ))
        ) : (
          <tr>
            <td colSpan="5" className="py-12 text-center text-[13px] text-slate-400 font-semibold bg-slate-50/20 rounded-b-[8px] border-dashed border border-slate-100">
              No team members found matching the current filters.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

// --- MAIN WORKLOAD PANEL ---
export default function WorkloadPanel({ employees = [], pendingApprovals = [], onReview, onApprove, searchQuery }) {
  const [activeTab, setActiveTab] = useState('workload'); // 'workload' or 'approvals'

  // Dropdown states
  const [teamFilter, setTeamFilter] = useState('All Teams');
  const [sortOrder, setSortOrder] = useState('High - Low');
  const [teamDropdownOpen, setTeamDropdownOpen] = useState(false);
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);

  // Pagination states
  const [currentPageWorkload, setCurrentPageWorkload] = useState(1);
  const [currentPageApprovals, setCurrentPageApprovals] = useState(1);
  const itemsPerPage = 4;

  // Filtered and Sorted Workload Data
  const processedWorkload = useMemo(() => {
    let result = [...employees];

    // Search query filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(emp =>
        emp.name.toLowerCase().includes(q) ||
        emp.role.toLowerCase().includes(q) ||
        emp.team.toLowerCase().includes(q)
      );
    }

    // Team Filter
    if (teamFilter !== 'All Teams') {
      result = result.filter(emp => emp.team === teamFilter);
    }

    // Sort order (Workload Percentage)
    result.sort((a, b) => {
      const pctA = (a.activeHrs / a.limitHrs) * 100;
      const pctB = (b.activeHrs / b.limitHrs) * 100;
      return sortOrder === 'High - Low' ? pctB - pctA : pctA - pctB;
    });

    return result;
  }, [employees, teamFilter, sortOrder, searchQuery]);

  // Paginated workload data
  const totalPagesWorkload = Math.ceil(processedWorkload.length / itemsPerPage) || 1;
  const paginatedWorkload = useMemo(() => {
    const startIdx = (currentPageWorkload - 1) * itemsPerPage;
    return processedWorkload.slice(startIdx, startIdx + itemsPerPage);
  }, [processedWorkload, currentPageWorkload]);

  // Paginated approvals data
  const totalPagesApprovals = Math.ceil(pendingApprovals.length / itemsPerPage) || 1;
  const paginatedApprovals = useMemo(() => {
    const startIdx = (currentPageApprovals - 1) * itemsPerPage;
    return pendingApprovals.slice(startIdx, startIdx + itemsPerPage);
  }, [pendingApprovals, currentPageApprovals]);

  // Adjust page number if list size changes
  useEffect(() => {
    if (currentPageWorkload > totalPagesWorkload) {
      setCurrentPageWorkload(totalPagesWorkload);
    }
  }, [totalPagesWorkload, currentPageWorkload]);

  useEffect(() => {
    if (currentPageApprovals > totalPagesApprovals) {
      setCurrentPageApprovals(totalPagesApprovals);
    }
  }, [totalPagesApprovals, currentPageApprovals]);

  const handleWorkloadPageChange = (direction) => {
    if (direction === 'prev' && currentPageWorkload > 1) {
      setCurrentPageWorkload(currentPageWorkload - 1);
    } else if (direction === 'next' && currentPageWorkload < totalPagesWorkload) {
      setCurrentPageWorkload(currentPageWorkload + 1);
    }
  };

  const handleApprovalsPageChange = (direction) => {
    if (direction === 'prev' && currentPageApprovals > 1) {
      setCurrentPageApprovals(currentPageApprovals - 1);
    } else if (direction === 'next' && currentPageApprovals < totalPagesApprovals) {
      setCurrentPageApprovals(currentPageApprovals + 1);
    }
  };

  return (
    <div className="bg-white border border-slate-100 rounded-[8px] p-6 flex flex-col justify-between min-h-[40px] select-none">

      {/* Top Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-slate-100 pb-5">

        {/* Toggle Tabs */}
        <div className="flex bg-slate-50 p-0.5 rounded-[4px] border border-slate-100">
          <button
            onClick={() => {
              setActiveTab('workload');
              setCurrentPageWorkload(1);
            }}
            className={`px-4.5 py-1.5 rounded-[4px] text-[13px] font-medium font-manrope transition-all duration-200 cursor-pointer ${activeTab === 'workload'
              ? 'bg-white text-brand-blue shadow-sm border border-slate-100/50'
              : 'text-[#6B7280] hover:text-brand-textPrimary'
              }`}
            style={{ paddingLeft: '18px', paddingRight: '18px' }}
          >
            Team Workload
          </button>

          <button
            onClick={() => {
              setActiveTab('approvals');
              setCurrentPageApprovals(1);
            }}
            className={`px-4.5 py-1.5 rounded-[4px] text-[13px] font-medium font-manrope transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${activeTab === 'approvals'
              ? 'bg-white text-brand-blue shadow-sm border border-slate-100/50'
              : 'text-[#6B7280] hover:text-brand-textPrimary'
              }`}
            style={{ paddingLeft: '18px', paddingRight: '18px' }}
          >
            <span>Pending Approval</span>
            {pendingApprovals.length > 0 && (
              <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse"></span>
            )}
          </button>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Team Filter */}
          <div className="relative">
            <button
              onClick={() => {
                setTeamDropdownOpen(!teamDropdownOpen);
                setSortDropdownOpen(false);
              }}
              className="flex items-center gap-2 px-3.5 py-2 border border-slate-100 hover:border-slate-200 rounded-[4px] text-[12px] font-bold text-[#6B7280] bg-white hover:bg-slate-50 transition-all w-full md:w-auto cursor-pointer"
            >
              <span>{teamFilter}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {teamDropdownOpen && (
              <div className="absolute right-0 mt-1.5 w-44 bg-white border border-slate-100 rounded-[4px] shadow-lg p-1.5 flex flex-col gap-0.5 z-20 animate-in fade-in slide-in-from-top-1 duration-150">
                {['All Teams', 'Design Team', 'Engineering Team', 'QA Team', 'Management Team'].map((team) => (
                  <button
                    key={team}
                    onClick={() => {
                      setTeamFilter(team);
                      setTeamDropdownOpen(false);
                      setCurrentPageWorkload(1);
                    }}
                    className={`px-3 py-2 text-[12px] font-semibold text-left rounded-[4px] transition-colors cursor-pointer ${teamFilter === team ? 'bg-[#EDF5FF] text-brand-blue' : 'text-slate-600 hover:bg-slate-50'
                      }`}
                  >
                    {team}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sort Filter */}
          <div className="relative">
            <button
              onClick={() => {
                setSortDropdownOpen(!sortDropdownOpen);
                setTeamDropdownOpen(false);
              }}
              className="flex items-center gap-2 px-3.5 py-2 border border-slate-100 hover:border-slate-200 rounded-[4px] text-[12px] font-bold text-[#6B7280] bg-white hover:bg-slate-50 transition-all w-full md:w-auto cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
              <span>{sortOrder}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {sortDropdownOpen && (
              <div className="absolute right-0 mt-1.5 w-40 bg-white border border-slate-100 rounded-[4px] shadow-lg p-1.5 flex flex-col gap-0.5 z-20 animate-in fade-in slide-in-from-top-1 duration-150">
                {['High - Low', 'Low - High'].map((sort) => (
                  <button
                    key={sort}
                    onClick={() => {
                      setSortOrder(sort);
                      setSortDropdownOpen(false);
                    }}
                    className={`px-3 py-2 text-[12px] font-semibold text-left rounded-[4px] transition-colors cursor-pointer ${sortOrder === sort ? 'bg-[#EDF5FF] text-brand-blue' : 'text-slate-600 hover:bg-slate-50'
                      }`}
                  >
                    {sort}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Table Content Area */}
      <div className="overflow-x-auto min-h-[280px] mt-4">
        {activeTab === 'workload' ? (
          <WorkloadTable
            paginatedWorkload={paginatedWorkload}
            onReview={onReview}
          />
        ) : (
          <ApprovalTable
            pendingApprovals={paginatedApprovals}
            onApprove={onApprove}
          />
        )}
      </div>

      {/* Pagination Footer - Center Aligned Minimal Layout */}
      {activeTab === 'workload' && processedWorkload.length > itemsPerPage && (
        <div className="flex items-center justify-center pt-5 mt-4 select-none">
          <div className="flex items-center gap-3">
            <button
              disabled={currentPageWorkload === 1}
              onClick={() => handleWorkloadPageChange('prev')}
              className="w-8 h-8 bg-white border border-slate-200 disabled:opacity-40 disabled:hover:bg-white rounded-[4px] flex items-center justify-center text-slate-600 transition-colors hover:bg-slate-50 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-[14px] font-medium text-slate-850 font-manrope">
              {currentPageWorkload} of {totalPagesWorkload}
            </span>
            <button
              disabled={currentPageWorkload === totalPagesWorkload}
              onClick={() => handleWorkloadPageChange('next')}
              className="w-8 h-8 bg-white border border-slate-200 disabled:opacity-40 disabled:hover:bg-white rounded-[4px] flex items-center justify-center text-slate-600 transition-colors hover:bg-slate-50 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {activeTab === 'approvals' && pendingApprovals.length > itemsPerPage && (
        <div className="flex items-center justify-center pt-5 mt-4 select-none">
          <div className="flex items-center gap-3">
            <button
              disabled={currentPageApprovals === 1}
              onClick={() => handleApprovalsPageChange('prev')}
              className="w-8 h-8 bg-white border border-slate-200 disabled:opacity-40 disabled:hover:bg-white rounded-[4px] flex items-center justify-center text-slate-600 transition-colors hover:bg-slate-50 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-[14px] font-medium text-slate-850 font-manrope">
              {currentPageApprovals} of {totalPagesApprovals}
            </span>
            <button
              disabled={currentPageApprovals === totalPagesApprovals}
              onClick={() => handleApprovalsPageChange('next')}
              className="w-8 h-8 bg-white border border-slate-200 disabled:opacity-40 disabled:hover:bg-white rounded-[4px] flex items-center justify-center text-slate-600 transition-colors hover:bg-slate-50 cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
