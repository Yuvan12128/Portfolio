import { CalendarCheck, CheckCircle2, LayoutDashboard, MinusCircle, Percent, ShieldCheck, Users } from 'lucide-react';

const sampleStudentRecords = [
  { id: 'S-001', label: 'Student 01', period: 'Period 1', status: 'Present', pct: 'Sample %' },
  { id: 'S-002', label: 'Student 02', period: 'Period 1', status: 'Present', pct: 'Sample %' },
  { id: 'S-003', label: 'Student 03', period: 'Period 2', status: 'Absent', pct: 'Sample %' },
  { id: 'S-004', label: 'Student 04', period: 'Period 2', status: 'Present', pct: 'Sample %' },
];

const samplePeriods = [
  { period: 'Period 1', subject: 'Subject A', state: 'Marked' },
  { period: 'Period 2', subject: 'Subject B', state: 'Marked' },
  { period: 'Period 3', subject: 'Subject C', state: 'Open' },
  { period: 'Period 4', subject: 'Subject D', state: 'Scheduled' },
];

export function AttendanceMockup() {
  return (
    <div
      id="project-preview"
      className="overflow-hidden rounded-2xl border border-slate-200/90 bg-[#f8fafc] surface-card dark:border-slate-800 dark:bg-[#0b1120]"
    >
      {/* Window Top Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-white px-4 py-3 sm:px-5 dark:border-slate-800 dark:bg-[#0f1624]">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
          </div>
          <span className="ml-2 text-[12px] font-semibold tracking-tight text-[#0f172a] dark:text-[#f1f5f9]">
            Attendance Dashboard · Application Preview
          </span>
        </div>

        <span className="rounded-md bg-[#eff6ff] px-2.5 py-1 text-[11px] font-semibold text-[#1d4ed8] dark:bg-[#1e293b] dark:text-[#60a5fa]">
          Sample / Demo UI Placeholder
        </span>
      </div>

      {/* Main Dashboard Layout */}
      <div className="grid grid-cols-1 gap-4 p-4 sm:p-6 lg:grid-cols-12">
        {/* Left Compact Sidebar Preview */}
        <aside className="rounded-xl border border-slate-200/80 bg-white p-4 lg:col-span-3 dark:border-slate-800 dark:bg-[#0f1624]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#64748b] dark:text-slate-400">
            Navigation
          </p>
          <ul className="mt-3 space-y-1.5 text-[13px]">
            <li className="flex items-center gap-2 rounded-lg bg-[#eff6ff] px-3 py-2 font-semibold text-[#1d4ed8] dark:bg-[#1e293b] dark:text-[#60a5fa]">
              <LayoutDashboard className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Dashboard</span>
            </li>
            <li className="flex items-center gap-2 rounded-lg px-3 py-2 font-medium text-[#475569] dark:text-slate-300">
              <Users className="h-4 w-4 shrink-0 text-[#64748b]" aria-hidden="true" />
              <span>Student List</span>
            </li>
            <li className="flex items-center gap-2 rounded-lg px-3 py-2 font-medium text-[#475569] dark:text-slate-300">
              <CalendarCheck className="h-4 w-4 shrink-0 text-[#64748b]" aria-hidden="true" />
              <span>Period-Wise</span>
            </li>
            <li className="flex items-center gap-2 rounded-lg px-3 py-2 font-medium text-[#475569] dark:text-slate-300">
              <Percent className="h-4 w-4 shrink-0 text-[#64748b]" aria-hidden="true" />
              <span>Attendance %</span>
            </li>
          </ul>

          <div className="mt-5 rounded-lg border border-slate-200/70 bg-[#f8fafc] p-3 dark:border-slate-800 dark:bg-[#090d16]">
            <div className="flex items-center gap-2 text-[11.5px] font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#1d4ed8] dark:text-[#60a5fa]" aria-hidden="true" />
              <span>Role Views</span>
            </div>
            <p className="mt-1 text-[11.5px] text-[#64748b] dark:text-slate-400">
              Admin · Staff · Student
            </p>
          </div>
        </aside>

        {/* Right Main Content Area */}
        <div className="space-y-4 lg:col-span-9">
          {/* Overview Cards */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-[#0f1624]">
              <p className="text-[11.5px] font-medium text-[#64748b] dark:text-slate-400">
                Attendance Dashboard
              </p>
              <p className="mt-1.5 text-[15px] font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
                Centralized Overview
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-[#0f1624]">
              <p className="text-[11.5px] font-medium text-[#64748b] dark:text-slate-400">
                Period-Wise Attendance
              </p>
              <p className="mt-1.5 text-[15px] font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
                Period 1 — Period N
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-white p-4 dark:border-slate-800 dark:bg-[#0f1624]">
              <p className="text-[11.5px] font-medium text-[#64748b] dark:text-slate-400">
                Attendance Percentage
              </p>
              <p className="mt-1.5 text-[15px] font-semibold text-[#1d4ed8] dark:text-[#60a5fa]">
                Auto-Calculated
              </p>
            </div>
          </div>

          {/* Student List & Period Records Grid */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            {/* Student List & Attendance Records */}
            <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white md:col-span-7 dark:border-slate-800 dark:bg-[#0f1624]">
              <div className="flex items-center justify-between border-b border-slate-200/70 px-4 py-3 dark:border-slate-800">
                <span className="text-[12.5px] font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
                  Student List & Attendance Records
                </span>
                <span className="text-[11px] text-[#64748b] dark:text-slate-400">
                  Generic Sample
                </span>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {sampleStudentRecords.map((row) => (
                  <div
                    key={row.id}
                    className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-[12.5px]"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[11px] text-[#64748b] dark:text-slate-400">
                        {row.id}
                      </span>
                      <span className="font-medium text-[#0f172a] dark:text-[#f1f5f9]">
                        {row.label}
                      </span>
                      <span className="text-[11.5px] text-[#64748b] dark:text-slate-400">
                        · {row.period}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium ${
                          row.status === 'Present'
                            ? 'bg-[#eff6ff] text-[#1d4ed8] dark:bg-[#1e293b] dark:text-[#60a5fa]'
                            : 'bg-slate-100 text-[#475569] dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {row.status === 'Present' ? (
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <MinusCircle className="h-3 w-3" aria-hidden="true" />
                        )}
                        {row.status}
                      </span>
                      <span className="text-[11.5px] font-medium text-[#64748b] dark:text-slate-400">
                        {row.pct}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Period-Wise Attendance Panel */}
            <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white md:col-span-5 dark:border-slate-800 dark:bg-[#0f1624]">
              <div className="flex items-center justify-between border-b border-slate-200/70 px-4 py-3 dark:border-slate-800">
                <span className="text-[12.5px] font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
                  Period-Wise Schedule
                </span>
                <span className="text-[11px] text-[#64748b] dark:text-slate-400">
                  Demo
                </span>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {samplePeriods.map((item) => (
                  <div
                    key={item.period}
                    className="flex items-center justify-between gap-2 px-4 py-2.5 text-[12.5px]"
                  >
                    <div>
                      <p className="font-medium text-[#0f172a] dark:text-[#f1f5f9]">
                        {item.period}
                      </p>
                      <p className="text-[11px] text-[#64748b] dark:text-slate-400">
                        {item.subject}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#f8fafc] px-2 py-0.5 text-[11px] font-medium text-[#475569] dark:bg-slate-800 dark:text-slate-300">
                      <CheckCircle2 className="h-3 w-3 text-[#1d4ed8] dark:text-[#60a5fa]" aria-hidden="true" />
                      {item.state}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
