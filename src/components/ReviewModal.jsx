import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronDown, Check, ArrowRight } from 'lucide-react';
import ReassignModal from './ReassignModal';

// --- SUBCOMPONENT: TASK CARD ---
function TaskCard({ task, isSelected, onClick }) {
  const isHigh = task.priority === 'High';
  const isMedium = task.priority === 'Medium';
  const prioColor = isHigh ? 'text-[#DC2626]' : isMedium ? 'text-[#D97706]' : 'text-[#16A34A]';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex px-4 py-3.5 flex-col items-start gap-2 rounded-xl border text-left w-full transition-all duration-200 cursor-pointer ${isSelected
        ? 'border-[#2563EB] bg-[#EDF5FF]'
        : 'border-slate-100 bg-white hover:border-[#93C5FD] hover:bg-[#EDF5FF]/30'
        }`}
    >
      <span className="text-[16px] font-semibold text-slate-800 leading-snug">
        {task.title}
      </span>
      <div className="flex items-center justify-between w-full text-[14px] font-medium text-[#6B7280] font-manrope">
        <span>
          Priority : <span className={`font-medium ${prioColor}`}>{task.priority}</span>
        </span>
        <span>
          Due : <span className="text-slate-700">{task.due}</span>
        </span>
        <span>
          Progress : <span className="text-slate-700">{task.progress ?? 40}%</span>
        </span>
      </div>
    </button>
  );
}

// --- WORKLOAD DRAWER ---
export default function ReviewModal({ employee, employees, onClose, onReassignTask }) {
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [showReassignModal, setShowReassignModal] = useState(false);
  const [showDeadlineEditor, setShowDeadlineEditor] = useState(false);
  const [newDeadlineDate, setNewDeadlineDate] = useState('');
  const [innerSuccessMsg, setInnerSuccessMsg] = useState('');
  const [taskDropdownOpen, setTaskDropdownOpen] = useState(false);

  useEffect(() => {
    if (employee && employee.tasks.length > 0) {
      setSelectedTaskId(employee.tasks[0].id);
    } else {
      setSelectedTaskId(null);
    }
  }, [employee]);

  if (!employee) return null;

  const pct = Math.round((employee.activeHrs / employee.limitHrs) * 100);
  const scalePct = Math.round((pct / 125) * 100);
  const selectedTask = employee.tasks.find(t => t.id === selectedTaskId);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !showReassignModal) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, showReassignModal]);

  const handleConfirmReassign = (targetEmployeeId, priority, deadline) => {
    onReassignTask(employee.id, targetEmployeeId, selectedTaskId, priority, deadline);
    setShowReassignModal(false);
    setSelectedTaskId(null);
  };

  const handleAdjustDeadline = (e) => {
    e.preventDefault();
    if (!selectedTaskId || !newDeadlineDate) return;

    const dateObj = new Date(newDeadlineDate);
    const formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    onReassignTask(employee.id, employee.id, selectedTaskId, selectedTask.priority, formattedDate);

    setShowDeadlineEditor(false);
    setInnerSuccessMsg('Deadline adjusted successfully');
    setTimeout(() => setInnerSuccessMsg(''), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end font-manrope select-none">
      {/* Backdrop overlay */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/20 backdrop-blur-[2px] transition-opacity duration-200 animate-in fade-in"
      />

      {/* Slide-out Drawer Panel */}
      <div className="relative w-full sm:w-[520px] md:w-[560px] h-full bg-white shadow-2xl flex flex-col z-10 border-l border-slate-100 animate-in slide-in-from-right duration-200 ease-out">

        {/* Top Header Section */}
        <div className="px-8 pt-8 flex items-center bg-white shrink-0">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-[18px] font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2px]" />
            <span>Employee workload</span>
          </button>
        </div>

        {/* Scrollable Drawer Content */}
        <div className="flex-1 overflow-y-auto px-8 pt-10 pb-6 flex flex-col gap-8">

          {/* Profile Section */}
          <div className="flex flex-col items-center text-center">
            <div className="w-[80px] h-[80px] rounded-full overflow-hidden border border-slate-100 shadow-sm mb-6 flex items-center justify-center bg-slate-100 shrink-0">
              <img
                src={employee.avatar}
                alt={employee.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-2">
              <h2 className="text-[24px] font-semibold text-slate-900 leading-tight">
                {employee.name}
              </h2>
              <p className="text-[16px] font-medium text-[#6B7280] leading-none">
                {employee.role} - {employee.team}
              </p>
            </div>
          </div>

          {/* Details Section */}
          <div className="flex flex-col gap-4">
            <span className="text-[12px] font-medium tracking-wider uppercase text-[#6B7280]">
              Details
            </span>

            <div className="flex flex-col gap-6">
              {/* Activity Workload */}
              <div className="flex flex-col gap-3">
                <span className="text-[16px] font-normal text-[#1F2937]">
                  Activity Workload
                </span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[32px] font-semibold text-slate-900 leading-none">
                    {employee.activeHrs} hrs
                  </span>
                  <span className="text-[12px] font-medium text-[#6B7280] leading-none">
                    / {employee.limitHrs} Hrs
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="relative w-full h-[6px] bg-slate-100 rounded-full">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${employee.state === 'At Risk' ? 'bg-[#DC2626]' : employee.state === 'Normal' ? 'bg-[#F59E0B]' : 'bg-[#16A34A]'
                    }`}
                  style={{ width: `${Math.min(scalePct, 100)}%` }}
                />
                {/* Visual 100% capacity marker line */}
                <div
                  className="absolute top-0 bottom-0 w-[1.5px] border-l border-dashed z-10"
                  style={{ left: '80%', borderWidth: '5px', borderColor: "white" }}
                  title="100% Capacity Threshold"
                />
              </div>

              {/* Workload State */}
              <div className="flex flex-col gap-3">
                <span className="text-[16px] font-normal text-[#1F2937]">
                  Workload State
                </span>
                <div className="flex items-baseline gap-2.5">
                  <span className={`text-[32px] font-semibold ${employee.state === 'At Risk' ? 'text-[#DC2626]' : employee.state === 'Normal' ? 'text-[#D97706]' : 'text-[#16A34A]'
                    } leading-none`}>
                    {pct}%
                  </span>
                  <span className={`text-[16px] font-medium ${employee.state === 'At Risk' ? 'text-[#DC2626]' : employee.state === 'Normal' ? 'text-[#D97706]' : 'text-[#16A34A]'
                    } leading-none`}>
                    {employee.state}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Success messages */}
          {innerSuccessMsg && (
            <div className="bg-[#EDF5FF] text-[#2563EB] border border-[#2563EB]/10 rounded-xl p-3 flex items-center gap-2.5 text-[12.5px] font-medium animate-in fade-in slide-in-from-top-2 duration-200">
              <Check className="w-4.5 h-4.5 stroke-[2px]" />
              <span>{innerSuccessMsg}</span>
            </div>
          )}

          {/* Active Tasks Section */}
          <div className="flex flex-col gap-4">
            <span className="text-[12px] font-medium tracking-wider uppercase text-[#6B7280]">
              Active Tasks - {employee.tasks.length}
            </span>

            <div className="flex flex-col gap-4">
              {employee.tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  isSelected={selectedTaskId === task.id}
                  onClick={() => {
                    setSelectedTaskId(task.id);
                    setShowDeadlineEditor(false);
                    setTaskDropdownOpen(false);
                  }}
                />
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Actions Sticky Panel */}
        <div className="px-8 pb-8 pt-6 border-t border-slate-100 bg-white shrink-0 sticky bottom-0 z-20 flex flex-col gap-4">
          <span className="text-[12px] font-medium tracking-wider uppercase text-[#6B7280]">
            Action
          </span>

          {/* Inline Deadline Adjuster Overlay */}
          {showDeadlineEditor && selectedTask && (
            <form onSubmit={handleAdjustDeadline} className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between gap-3 shadow-lg animate-in slide-in-from-bottom-2 duration-200">
              <div className="relative flex-1">
                <input
                  type="date"
                  value={newDeadlineDate}
                  onChange={(e) => setNewDeadlineDate(e.target.value)}
                  required
                  className="w-full h-10 bg-slate-50 border border-slate-200 rounded-lg px-3 text-[13px] font-medium text-slate-800 focus:outline-none focus:border-slate-300 transition-colors"
                />
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowDeadlineEditor(false)}
                  className="px-3.5 h-10 text-[13px] text-slate-500 font-medium bg-slate-50 hover:bg-slate-100 rounded-lg cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3.5 h-10 text-[13px] text-white font-medium bg-[#2563EB] hover:bg-[#2563EB]/90 rounded-lg flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <span>Apply</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          )}

          {/* Actions Controls Row */}
          <div className="flex items-center gap-4 w-full">
            {/* Task selector Dropdown */}
            <div className="relative flex-1 min-w-0">
              {/* <button
                type="button"
                onClick={() => setTaskDropdownOpen(!taskDropdownOpen)}
                disabled={employee.tasks.length === 0}
                className="w-full h-12 border border-slate-200 bg-white hover:bg-slate-50/70 rounded-lg px-4 flex items-center justify-between text-left text-[14px] font-medium text-slate-700 disabled:opacity-45 disabled:cursor-not-allowed disabled:bg-slate-50 transition-colors cursor-pointer"
              > */}
              <span style={{ color: '#6B7280' }} className="-full h-12 border border-slate-200 bg-white hover:bg-slate-50/70 rounded-lg px-4 flex items-center justify-between text-left text-[14px] font-medium text-slate-700 disabled:opacity-45 disabled:cursor-not-allowed disabled:bg-slate-50 transition-colors truncate mr-2'">
                {selectedTask ? selectedTask.title.length > 25 ? selectedTask.title.substring(0, 25) + '...' : selectedTask.title : 'Select Task'}
              </span>
              {/* <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${taskDropdownOpen ? 'rotate-180' : ''}`} /> */}
              {/* </button> */}

              {/* Task Options Dropdown Overlay */}
              {/* {taskDropdownOpen && (
                <div className="absolute bottom-full left-0 right-0 mb-2 bg-white border border-slate-200 shadow-2xl rounded-xl p-1.5 flex flex-col gap-0.5 z-[70] animate-in fade-in slide-in-from-bottom-2 duration-150 max-h-48 overflow-y-auto">
                  {employee.tasks.map((task) => (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => {
                        setSelectedTaskId(task.id);
                        setTaskDropdownOpen(false);
                        setShowDeadlineEditor(false);
                      }}
                      className={`text-left p-2.5 rounded-lg text-[13px] font-medium transition-colors truncate cursor-pointer ${selectedTaskId === task.id
                        ? 'bg-[#EDF5FF] text-[#2563EB]'
                        : 'hover:bg-slate-50 text-slate-700'
                        }`}
                    >
                      {task.title}
                    </button>
                  ))}
                </div>
              )} */}
            </div>

            {/* Reassign Button */}
            <button
              type="button"
              onClick={() => {
                setShowReassignModal(true);
                setTaskDropdownOpen(false);
              }}
              disabled={!selectedTaskId}
              className="h-12 px-5 bg-[#2563EB] hover:bg-[#2563EB]/90 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed text-white rounded-lg text-[14px] font-medium transition-colors shrink-0 flex items-center justify-center cursor-pointer"
            >
              Reassign
            </button>

            {/* Adjust Deadline Button */}
            <button
              type="button"
              onClick={() => {
                setShowDeadlineEditor(true);
                setNewDeadlineDate('');
                setTaskDropdownOpen(false);
              }}
              disabled={!selectedTaskId}
              className="h-12 px-5 bg-white hover:bg-slate-50 border border-[#2563EB] text-[#2563EB] disabled:opacity-45 disabled:cursor-not-allowed rounded-lg text-[14px] font-medium transition-colors shrink-0 flex items-center justify-center cursor-pointer"
            >
              Adjust Deadline
            </button>
          </div>
        </div>

      </div>

      {/* Centered Reassign Modal */}
      {showReassignModal && selectedTask && (
        <ReassignModal
          task={selectedTask}
          sourceEmployee={employee}
          employees={employees}
          onConfirm={handleConfirmReassign}
          onClose={() => setShowReassignModal(false)}
        />
      )}
    </div>
  );
}
