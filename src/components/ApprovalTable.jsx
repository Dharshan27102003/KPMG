import React, { useState, useEffect, useRef } from 'react';
import { MoreHorizontal, X, Check, AlertTriangle, RefreshCw } from 'lucide-react';

// --- CUSTOM ACTION DROPDOWN COMPONENT ---
function ActionDropdown({ isOpen, onClose, onApprove, onReject, onRequestChanges, triggerRef }) {
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target)
      ) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) return null;

  return (
    <div
      ref={dropdownRef}
      className="absolute right-4 mt-1 w-44 bg-white border border-slate-200/80 shadow-lg rounded-[4px] p-1 z-50 animate-in fade-in slide-in-from-top-1 duration-150 flex flex-col gap-0.5 select-none"
    >
      <button
        onClick={() => {
          onApprove();
          onClose();
        }}
        className="flex items-center justify-between px-3 py-2 rounded-[4px] text-[12.5px] font-semibold text-slate-600 hover:bg-[#EDF5FF] hover:text-[#2563EB] transition-all duration-200 text-left w-full cursor-pointer"
      >
        <span>Approve</span>
        <Check className="w-3.5 h-3.5 opacity-60" />
      </button>
      <button
        onClick={() => {
          onReject();
          onClose();
        }}
        className="flex items-center justify-between px-3 py-2 rounded-[4px] text-[12.5px] font-semibold text-slate-600 hover:bg-[#FEF2F2] hover:text-[#DC2626] transition-all duration-200 text-left w-full cursor-pointer"
      >
        <span>Reject</span>
        <X className="w-3.5 h-3.5 opacity-60" />
      </button>
      <button
        onClick={() => {
          onRequestChanges();
          onClose();
        }}
        className="flex items-center justify-between px-3 py-2 rounded-[4px] text-[12.5px] font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-800 transition-all duration-200 text-left w-full cursor-pointer"
      >
        <span>Request Changes</span>
        <RefreshCw className="w-3.5 h-3.5 opacity-60" />
      </button>
    </div>
  );
}


// --- PRIORITY INDICATOR WITH SEMANTIC COLORS ---
function PriorityIndicator({ priority }) {
  let textColor = 'text-[#D97706]'; // Medium (yellow/orange)
  if (priority === 'High') {
    textColor = 'text-[#DC2626]'; // Red
  } else if (priority === 'Low') {
    textColor = 'text-[#16A34A]'; // Green
  }

  return (
    <span className={`text-[14px] font-medium ${textColor} font-manrope select-none`}>
      {priority}
    </span>
  );
}

// --- TABLE ROW COMPONENT ---
function ApprovalRow({ request, onSelectApprove, onReject, onRequestChanges }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const triggerRef = useRef(null);

  return (
    <tr className="group hover:bg-slate-50/40 transition-colors duration-150 border-b border-slate-100/50 last:border-b-0">
      {/* Request Column */}
      <td className="py-3 pl-4">
        <div className="flex flex-col">
          <span className="text-[14px] font-semibold text-[#1F2937] leading-tight mb-0.5 group-hover:text-slate-950 transition-colors">
            {request.title}
          </span>
          <span className="text-[12px] text-[#6B7280] font-normal leading-none font-manrope">
            {request.team}
          </span>
        </div>
      </td>

      {/* Raised On Column */}
      <td className="py-3">
        <span className="text-[14px] font-medium text-[#1F2937] leading-tight font-manrope">
          {request.raisedOn}
        </span>
      </td>

      {/* Impact Column */}
      <td className="py-3">
        <span className="text-[14px] font-medium text-[#1F2937] leading-tight font-manrope">
          {request.impact}
        </span>
      </td>

      {/* Priority Column */}
      <td className="py-3">
        <PriorityIndicator priority={request.priority} />
      </td>

      {/* Actions Column */}
      <td className="py-3 text-right relative pr-4">
        <div className="inline-block text-right">
          <button
            ref={triggerRef}
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className={`w-8 h-8 rounded-[4px] border flex items-center justify-center transition-all duration-150 cursor-pointer ${dropdownOpen
                ? 'border-slate-300 bg-slate-50 text-slate-700'
                : 'border-transparent text-slate-400 hover:text-slate-700 hover:bg-slate-100/50 hover:border-slate-200'
              }`}
          >
            <MoreHorizontal className="w-4.5 h-4.5 stroke-[2.2px]" />
          </button>
        </div>

        {/* Floating Context Action Dropdown */}
        <ActionDropdown
          isOpen={dropdownOpen}
          triggerRef={triggerRef}
          onClose={() => setDropdownOpen(false)}
          onApprove={onSelectApprove}
          onReject={() => onReject(request.id)}
          onRequestChanges={() => onRequestChanges(request.id)}
        />
      </td>
    </tr>
  );
}

// --- CONFIRMATION APPROVAL MODAL ---
function ApprovalModal({ request, onConfirm, onClose }) {
  // Close modal on ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 select-none">
      {/* Backdrop overlay */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/20 backdrop-blur-[2px] transition-opacity duration-300 animate-in fade-in"
      />

      {/* Centered Modal Container */}
      <div className="relative w-full max-w-[420px] bg-white rounded-[8px] border border-slate-100 shadow-2xl overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-250 flex flex-col font-manrope">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-[17px] font-bold text-slate-800">Confirm Approval</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-[4px] border border-slate-100 hover:border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-600 bg-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 flex flex-col gap-2">
          <p className="text-[13.5px] text-slate-600 font-medium leading-relaxed">
            You are about to approve deployment access for the {request?.team?.toLowerCase() || 'team'}.
          </p>
        </div>

        {/* Footer Actions */}
        <div className="px-6 pb-6 pt-3 flex items-center gap-3 justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-10 px-4 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-700 rounded-[4px] text-[13px] font-bold transition-colors cursor-pointer focus:outline-none"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-10 px-4 bg-[#2563EB] hover:bg-[#2563EB]/90 text-white rounded-[4px] text-[13px] font-bold transition-all shadow-sm cursor-pointer focus:outline-none"
          >
            Approve
          </button>
        </div>
      </div>
    </div>
  );
}

// --- MAIN APPROVAL TABLE COMPONENT ---
export default function ApprovalTable({ pendingApprovals, onApprove }) {
  const [activeModalRequest, setActiveModalRequest] = useState(null);

  return (
    <div className="w-full select-none overflow-visible">
      {/* Table grid */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-[14px] font-medium text-[#1F2937] select-none font-manrope">
              <th className="py-2 pl-4 font-medium bg-[#EDF5FF] rounded-l-[4px]">Request</th>
              <th className="py-2 font-medium bg-[#EDF5FF]">Raised on</th>
              <th className="py-2 font-medium bg-[#EDF5FF]">Impact</th>
              <th className="py-2 font-medium bg-[#EDF5FF]">Priority</th>
              <th className="py-2 text-right pr-4 font-medium bg-[#EDF5FF] rounded-r-[4px]">Action</th>
            </tr>
          </thead>
          <tbody>
            {pendingApprovals.map((req) => (
              <ApprovalRow
                key={req.id}
                request={req}
                onSelectApprove={() => setActiveModalRequest(req)}
                onReject={(id) => onApprove(id, 'reject')}
                onRequestChanges={(id) => onApprove(id, 'changes')}
              />
            ))}
            {pendingApprovals.length === 0 && (
              <tr>
                <td colSpan="5" className="py-12 text-center text-[13px] text-slate-400 font-semibold bg-slate-50/20 rounded-b-[8px] border-dashed border border-slate-100">
                  All requests cleared. No pending approvals.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Confirmation approval modal */}
      {activeModalRequest && (
        <ApprovalModal
          request={activeModalRequest}
          onConfirm={() => {
            onApprove(activeModalRequest.id, 'approve');
            setActiveModalRequest(null);
          }}
          onClose={() => setActiveModalRequest(null)}
        />
      )}
    </div>
  );
}
