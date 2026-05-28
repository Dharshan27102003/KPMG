import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Metrics from './components/Metrics';
import OverviewSection from './components/OverviewSection';
import WorkloadPanel from './components/WorkloadPanel';
import ReviewModal from './components/ReviewModal';
import {
  FolderKanban,
  Users,
  TrendingUp,
  Settings as SettingsIcon,
  CheckCircle2,
  AlertCircle,
  Clock,
  UserPlus,
  Lock,
  BellRing
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchValue, setSearchValue] = useState('');

  // Dashboard Live Stats (initial base, overloaded and approvals will be dynamic)
  const [metricsData, setMetricsData] = useState({
    totalEmployees: 123
  });

  // Active selected employee for Review Modal
  const [reviewEmployee, setReviewEmployee] = useState(null);

  // Active pending approval requests list
  const [pendingApprovals, setPendingApprovals] = useState([
    {
      id: 101,
      title: 'Deployment access approval',
      team: 'Backend Team',
      raisedOn: 'Before 2 hr',
      impact: 'Delaying the release',
      priority: 'High'
    },
    {
      id: 102,
      title: 'Deployment access approval',
      team: 'Backend Team',
      raisedOn: 'Before 2 hr',
      impact: 'Delaying the release',
      priority: 'High'
    },
    {
      id: 103,
      title: 'Deployment access approval',
      team: 'Backend Team',
      raisedOn: 'Before 2 hr',
      impact: 'Delaying the release',
      priority: 'High'
    },
    {
      id: 104,
      title: 'Deployment access approval',
      team: 'Backend Team',
      raisedOn: 'Before 2 hr',
      impact: 'Delaying the release',
      priority: 'High'
    },
    {
      id: 105,
      title: 'Infrastructure scaling request',
      team: 'DevOps Team',
      raisedOn: 'Before 3 hr',
      impact: 'Blocking testing environment',
      priority: 'High'
    },
    {
      id: 106,
      title: 'QA staging environment budget approval',
      team: 'QA Team',
      raisedOn: 'Before 4 hr',
      impact: 'Delaying automated test suite',
      priority: 'Medium'
    }
  ]);

  // Active workload list (stored in App state for live mutation)
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: 'Dharshan Raj',
      role: 'UI/UX Engineer',
      team: 'Design Team',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256&h=256',
      activeHrs: 23, // 115% of 20
      limitHrs: 20,
      tasksCount: 3,
      state: 'At Risk',
      email: 'dharshan@cspl.com',
      tasks: [
        { id: 't1', title: 'Dashboard Design (UX/UI)', priority: 'High', due: 'Today', progress: 40, workloadHrs: 9, workloadState: 'At Risk' },
        { id: 't2', title: 'Dashboard Design (Prototyping)', priority: 'Medium', due: 'Tomorrow', progress: 40, workloadHrs: 8, workloadState: 'Normal' },
        { id: 't3', title: 'Dashboard Design (Visual Audit)', priority: 'Low', due: 'In 2 days', progress: 40, workloadHrs: 6, workloadState: 'Normal' }
      ]
    },
    {
      id: 2,
      name: 'Baladitya V',
      role: 'Senior Product Designer',
      team: 'Design Team',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=256&h=256',
      activeHrs: 18,
      limitHrs: 20,
      tasksCount: 2,
      state: 'Normal',
      email: 'baladitya@cspl.com',
      tasks: [
        { id: 't4', title: 'Client Journey Mapping', priority: 'Medium', due: 'In 3 days', progress: 70, workloadHrs: 10, workloadState: 'Normal' },
        { id: 't5', title: 'Notion Integration Specification', priority: 'Low', due: 'Next week', progress: 90, workloadHrs: 8, workloadState: 'Low' }
      ]
    },
    {
      id: 3,
      name: 'Sarah Jenkins',
      role: 'QA Lead',
      team: 'QA Team',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=256&h=256',
      activeHrs: 12,
      limitHrs: 20,
      tasksCount: 1,
      state: 'Low',
      email: 'sarah.j@cspl.com',
      tasks: [
        { id: 't6', title: 'Staging Env End-to-End Test Suite run', priority: 'High', due: 'Today', progress: 50, workloadHrs: 12, workloadState: 'Normal' }
      ]
    },
    {
      id: 4,
      name: 'Alex Rivers',
      role: 'Frontend Architect',
      team: 'Engineering Team',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=256&h=256',
      activeHrs: 28,
      limitHrs: 20,
      tasksCount: 4,
      state: 'At Risk',
      email: 'alex.r@cspl.com',
      tasks: [
        { id: 't7', title: 'Vercel Deployment Pipeline Setup', priority: 'High', due: 'Today', progress: 80, workloadHrs: 8, workloadState: 'At Risk' },
        { id: 't8', title: 'Recharts Graph Rendering Lag Debugging', priority: 'High', due: 'Today', progress: 40, workloadHrs: 8, workloadState: 'At Risk' },
        { id: 't9', title: 'Tailwind config dynamic utility check', priority: 'Medium', due: 'Tomorrow', progress: 60, workloadHrs: 6, workloadState: 'Normal' },
        { id: 't10', title: 'Shadcn Radix UI integration POC', priority: 'Low', due: 'In 4 days', progress: 90, workloadHrs: 6, workloadState: 'Normal' }
      ]
    },
    {
      id: 5,
      name: 'Monica Geller',
      role: 'Lead Project Manager',
      team: 'Management Team',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=256&h=256',
      activeHrs: 20,
      limitHrs: 20,
      tasksCount: 3,
      state: 'Normal',
      email: 'monica@cspl.com',
      tasks: [
        { id: 't11', title: 'Q2 Sprint Planning Coordination', priority: 'High', due: 'Tomorrow', progress: 30, workloadHrs: 8, workloadState: 'Normal' },
        { id: 't12', title: 'Resource allocation report finalization', priority: 'Medium', due: 'In 2 days', progress: 50, workloadHrs: 7, workloadState: 'Normal' },
        { id: 't13', title: 'Figma license billing review', priority: 'Low', due: 'In 5 days', progress: 80, workloadHrs: 5, workloadState: 'Low' }
      ]
    },
    {
      id: 6,
      name: 'Rachel Green',
      role: 'Visual Designer',
      team: 'Design Team',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=256&h=256',
      activeHrs: 8,
      limitHrs: 20,
      tasksCount: 1,
      state: 'Low',
      email: 'rachel@cspl.com',
      tasks: [
        { id: 't14', title: 'Brand Deck Style Guide Asset Creation', priority: 'Low', due: 'In 4 days', progress: 10, workloadHrs: 8, workloadState: 'Low' }
      ]
    }
  ]);

  // Live Toast state
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const getWorkloadState = (activeHrs, limitHrs) => {
    const pct = Math.round((activeHrs / limitHrs) * 100);
    if (pct >= 110) return 'At Risk';
    if (pct >= 70) return 'Normal';
    return 'Low';
  };

  // Reassign Task callback from Drawer
  const handleReassignTask = (sourceEmployeeId, targetEmployeeId, taskId, newPriority, newDeadline) => {
    const sourceEmp = employees.find(e => e.id === sourceEmployeeId);
    const targetEmp = employees.find(e => e.id === targetEmployeeId);
    const task = sourceEmp?.tasks?.find(t => t.id === taskId);

    if (!sourceEmp || !task) return;

    // Update the task properties
    const updatedTask = {
      ...task,
      priority: newPriority,
      due: newDeadline
    };

    setEmployees(prevEmployees => {
      const updated = prevEmployees.map(emp => {
        // Case 1: Adjusting task details on the same employee
        if (sourceEmployeeId === targetEmployeeId && emp.id === sourceEmployeeId) {
          const newTasks = emp.tasks.map(t => t.id === taskId ? updatedTask : t);
          const updatedEmp = {
            ...emp,
            tasks: newTasks
          };
          if (reviewEmployee && reviewEmployee.id === emp.id) {
            setReviewEmployee(updatedEmp);
          }
          return updatedEmp;
        }

        // Case 2: Source employee losing the task
        if (emp.id === sourceEmployeeId) {
          const newTasks = emp.tasks.filter(t => t.id !== taskId);
          const reducedHrs = Math.max(emp.activeHrs - (task.workloadHrs || 6), 0);
          const newState = getWorkloadState(reducedHrs, emp.limitHrs);

          const updatedEmp = {
            ...emp,
            tasks: newTasks,
            activeHrs: reducedHrs,
            tasksCount: newTasks.length,
            state: newState
          };

          if (reviewEmployee && reviewEmployee.id === emp.id) {
            setReviewEmployee(updatedEmp);
          }

          return updatedEmp;
        }

        // Case 3: Target employee gaining the task
        if (emp.id === targetEmployeeId) {
          const newTasks = [...emp.tasks, updatedTask];
          const increasedHrs = emp.activeHrs + (task.workloadHrs || 6);
          const newState = getWorkloadState(increasedHrs, emp.limitHrs);

          const updatedEmp = {
            ...emp,
            tasks: newTasks,
            activeHrs: increasedHrs,
            tasksCount: newTasks.length,
            state: newState
          };

          if (reviewEmployee && reviewEmployee.id === emp.id) {
            setReviewEmployee(updatedEmp);
          }

          return updatedEmp;
        }

        return emp;
      });
      return updated;
    });

    if (sourceEmployeeId === targetEmployeeId) {
      showToast('Task details updated successfully.');
    } else {
      showToast(`Task "${task.title}" reassigned to ${targetEmp?.name || 'employee'} successfully.`);
    }
  };

  // Approve/Decline requests callback
  const handleApproveRequest = (id, action) => {
    const req = pendingApprovals.find(r => r.id === id);
    setPendingApprovals(prev => prev.filter(r => r.id !== id));

    if (action === 'approve') {
      showToast(`${req?.title || 'Deployment access'} approved`);
    } else if (action === 'reject') {
      showToast(`${req?.title || 'Deployment access'} rejected`);
    } else {
      showToast(`Changes requested for ${req?.title || 'Request'}`);
    }
  };

  // Dynamic calculations
  const activeMetricsData = {
    totalEmployees: 123,
    overloadedEmployees: 1 + employees.filter(emp => (emp.activeHrs / emp.limitHrs) >= 1.10).length,
    pendingApprovals: pendingApprovals.length
  };

  return (
    <div className="min-h-screen bg-[#F3F6FA] font-manrope flex flex-row p-6 gap-6">
      {/* Toast Notification repositioned top-right */}
      {toast && (
        <div className="fixed top-6 right-6 bg-white text-black rounded-2xl px-5 py-3.5 shadow-2xl z-[100] flex items-center gap-3 animate-in slide-in-from-top-5 duration-250">
          <CheckCircle2 className="w-5 h-5 text-brand-green" />
          <span className="text-[13.5px] font-semibold">{toast.message}</span>
        </div>
      )}

      {/* Left Sidebar Layout */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Right Column Layout Wrapper */}
      <div className="flex-1 flex flex-col min-w-0 gap-6">
        {/* Top Navbar */}
        <Navbar searchValue={searchValue} setSearchValue={setSearchValue} />

        {/* Main Content Area */}
        <main className="flex flex-col gap-6">

          {activeTab === 'dashboard' && (
            <>
              {/* Header Greeting */}
              <div className="flex flex-col gap-1.5 select-none animate-in fade-in duration-300">
                <h1 className="text-[24px] font-semibold text-brand-textPrimary tracking-tight font-manrope">
                  Good morning, Baladitya 👋
                </h1>
                <p className="text-[14px] text-brand-textSecondary font-medium">
                  Here's what's happening with your team today.
                </p>
              </div>

              {/* Top Operational Metrics */}
              <Metrics data={activeMetricsData} />

              {/* Middle Section (Project Overview + Productivity Timeline) */}
              <OverviewSection />

              {/* Bottom Section (Team Workload + Approvals Tabbed Panel) */}
              <WorkloadPanel
                employees={employees}
                pendingApprovals={pendingApprovals}
                onReview={(emp) => setReviewEmployee(emp)}
                onApprove={handleApproveRequest}
                searchQuery={searchValue}
              />
            </>
          )}

          {activeTab === 'projects' && (
            <div className="flex flex-col gap-6 animate-in fade-in duration-200 select-none">
              <div className="flex flex-col gap-1.5">
                <h2 className="text-[24px] font-semibold text-brand-textPrimary">Projects</h2>
                <p className="text-[14px] text-brand-textSecondary">Overview of ongoing team initiatives and deliveries.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-2">
                {[
                  { name: 'Core Design Refactor', status: 'On Track', color: 'bg-brand-green', tasks: 12, completed: 10, delay: 'No delay' },
                  { name: 'Notion Integration App', status: 'Behind', color: 'bg-[#F59E0B]', tasks: 22, completed: 14, delay: '3 days behind' },
                  { name: 'SaaS Billing Module', status: 'Blocked', color: 'bg-brand-red', tasks: 8, completed: 3, delay: 'API Token locked' }
                ].map((proj, idx) => (
                  <div key={idx} className="bg-white border border-slate-100 rounded-card p-6 flex flex-col justify-between min-h-[190px]">
                    <div className="flex justify-between items-start">
                      <div className="flex flex-col gap-1">
                        <span className="text-[14.5px] font-bold text-slate-800">{proj.name}</span>
                        <span className="text-[11.5px] text-slate-400">Total Tasks: {proj.tasks}</span>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md text-white ${proj.status === 'On Track' ? 'bg-brand-green' : proj.status === 'Behind' ? 'bg-[#F59E0B]' : 'bg-brand-red'}`}>
                        {proj.status}
                      </span>
                    </div>

                    <div className="flex flex-col gap-3 mt-4">
                      <div className="flex justify-between text-[11px] text-slate-500">
                        <span>Progress: {Math.round((proj.completed / proj.tasks) * 100)}%</span>
                        <span className={proj.status === 'Blocked' ? 'text-brand-red font-semibold' : 'text-slate-400'}>{proj.delay}</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${proj.status === 'On Track' ? 'bg-brand-green' : proj.status === 'Behind' ? 'bg-[#F59E0B]' : 'bg-brand-red'}`} style={{ width: `${(proj.completed / proj.tasks) * 100}%` }}></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'teams' && (
            <div className="flex flex-col gap-6 animate-in fade-in duration-200 select-none">
              <div className="flex flex-col gap-1.5">
                <h2 className="text-[24px] font-semibold text-brand-textPrimary">Teams</h2>
                <p className="text-[14px] text-brand-textSecondary">Operational allocation and team resource breakdowns.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                {[
                  { name: 'Design Team', lead: 'Dharshan Raj', headcount: 8, load: '115% Capacity (Overloaded)', status: 'At Risk', icon: Users },
                  { name: 'Engineering Core', lead: 'Alex Rivers', headcount: 14, load: '92% Capacity (Optimal)', status: 'Healthy', icon: Users },
                  { name: 'QA & Staging', lead: 'Sarah Jenkins', headcount: 5, load: '65% Capacity (Underutilized)', status: 'Healthy', icon: Users },
                  { name: 'Management & Alignment', lead: 'Monica Geller', headcount: 4, load: '98% Capacity (Optimal)', status: 'Healthy', icon: Users }
                ].map((team, idx) => (
                  <div key={idx} className="bg-white border border-slate-100 rounded-card p-6 flex justify-between items-center">
                    <div className="flex items-center gap-4.5">
                      <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center text-slate-400">
                        <Users className="w-6 h-6" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[15px] font-bold text-slate-800">{team.name}</span>
                        <span className="text-[12px] text-slate-400 mt-1">Lead: {team.lead} • {team.headcount} Members</span>
                        <span className={`text-[11.5px] font-medium mt-1.5 ${team.status === 'At Risk' ? 'text-brand-red' : 'text-brand-green'}`}>{team.load}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="flex flex-col gap-6 animate-in fade-in duration-200 select-none">
              <div className="flex flex-col gap-1.5">
                <h2 className="text-[24px] font-semibold text-brand-textPrimary">Operational Reports</h2>
                <p className="text-[14px] text-brand-textSecondary">Deep analytical insights on workforce productivity and scheduling efficiency.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-2">
                <div className="bg-white border border-slate-100 rounded-card p-6 flex flex-col gap-4">
                  <div className="flex items-center gap-2 text-brand-blue">
                    <TrendingUp className="w-5 h-5" />
                    <span className="text-[14px] font-bold uppercase tracking-wider">Productivity Index</span>
                  </div>
                  <p className="text-[13px] text-slate-500 leading-relaxed">
                    Overall project productivity has stabilized at <span className="font-semibold text-slate-800">84%</span> this month. Task reallocations have reduced bottleneck cycles by <span className="font-semibold text-brand-green">14.2%</span>.
                  </p>
                </div>
                <div className="bg-white border border-slate-100 rounded-card p-6 flex flex-col gap-4">
                  <div className="flex items-center gap-2 text-[#F59E0B]">
                    <Clock className="w-5 h-5" />
                    <span className="text-[14px] font-bold uppercase tracking-wider">Burnout Warning Logs</span>
                  </div>
                  <p className="text-[13px] text-slate-500 leading-relaxed">
                    Burnout indicator alert warnings have fallen from <span className="font-semibold text-slate-800">6 flags</span> to <span className="font-semibold text-brand-green">2 flags</span> after capacity threshold balancing.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="flex flex-col gap-6 animate-in fade-in duration-200 select-none">
              <div className="flex flex-col gap-1.5">
                <h2 className="text-[24px] font-semibold text-brand-textPrimary">Settings</h2>
                <p className="text-[14px] text-brand-textSecondary">Manage company workspace configuration and notification policies.</p>
              </div>

              <div className="bg-white border border-slate-100 rounded-card p-6 max-w-2xl flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[12px] font-bold text-slate-400 uppercase tracking-wider">Workspace Title</label>
                  <input type="text" defaultValue="WorkPulse Corporate" className="h-11 bg-slate-50 border border-slate-100 rounded-xl px-4 text-[13.5px] font-medium text-slate-800 focus:outline-none focus:border-brand-blue/50" />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[12px] font-bold text-slate-400 uppercase tracking-wider">Overload Alert Threshold</label>
                  <div className="flex items-center gap-3">
                    <input type="number" defaultValue="20" className="w-24 h-11 bg-slate-50 border border-slate-100 rounded-xl px-4 text-[13.5px] font-medium text-slate-800 focus:outline-none focus:border-brand-blue/50" />
                    <span className="text-[13px] text-slate-500 font-medium">weekly working hours per team member</span>
                  </div>
                </div>

                <div className="h-px bg-slate-100 my-1"></div>

                <div className="flex items-center justify-between">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[13.5px] font-bold text-slate-800">Push Slack Alerts</span>
                    <span className="text-[12px] text-slate-400">Trigger warnings in Slack #operations when employees exceed 110%</span>
                  </div>
                  <div className="w-11 h-6 bg-brand-blue rounded-full p-[2px] flex items-center justify-end cursor-pointer">
                    <div className="w-5 h-5 bg-white rounded-full shadow-sm"></div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* Slide-out review drawer */}
      {reviewEmployee && (
        <ReviewModal
          employee={reviewEmployee}
          employees={employees}
          onClose={() => setReviewEmployee(null)}
          onReassignTask={handleReassignTask}
        />
      )}
    </div>
  );
}
