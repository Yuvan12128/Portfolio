import { useState } from 'react';
import {
  BarChart3,
  ClipboardCheck,
  LayoutDashboard,
  Lock,
  Users,
} from 'lucide-react';
import { isValidUrl } from '../utils/links';

const screenshotIcons = {
  login: Lock,
  dashboard: LayoutDashboard,
  'student-management': Users,
  'attendance-marking': ClipboardCheck,
  'attendance-report': BarChart3,
};

export function ScreenshotCard({ shot }) {
  const [imgFailed, setImgFailed] = useState(false);
  const hasImage = isValidUrl(shot.imageUrl) && !imgFailed;
  const Icon = screenshotIcons[shot.id] || LayoutDashboard;

  return (
    <figure className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white surface-card transition-colors hover:border-[#1d4ed8]/30 dark:border-slate-800 dark:bg-[#0f1624] dark:hover:border-[#60a5fa]/35">
      {hasImage ? (
        <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-200/70 bg-[#f8fafc] dark:border-slate-800 dark:bg-[#0b1120]">
          <img
            src={shot.imageUrl}
            alt={`${shot.title} screen of Student Attendance Management System`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        </div>
      ) : (
        <div className="flex aspect-[16/10] w-full flex-col justify-between border-b border-slate-200/70 bg-[#f8fafc] p-4 dark:border-slate-800 dark:bg-[#0b1120]">
          {/* Top mini wireframe bar */}
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#1d4ed8] dark:text-[#60a5fa]">
              {shot.number}
            </span>
            <span className="rounded bg-white px-2 py-0.5 text-[10.5px] font-medium text-[#64748b] ring-1 ring-slate-200/80 dark:bg-[#0f1624] dark:text-slate-400 dark:ring-slate-800">
              Screenshot Slot
            </span>
          </div>

          {/* Center minimal wireframe indicator */}
          <div className="mx-auto flex flex-col items-center text-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eff6ff] text-[#1d4ed8] dark:bg-[#1e293b] dark:text-[#60a5fa]">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="mt-2.5 text-[12.5px] font-semibold text-[#0f172a] dark:text-[#f1f5f9]">
              {shot.title}
            </p>
          </div>

          {/* Subtle bottom wireframe bars */}
          <div className="space-y-1.5" aria-hidden="true">
            <div className="h-1.5 w-3/4 rounded-full bg-slate-200/80 dark:bg-slate-800" />
            <div className="h-1.5 w-1/2 rounded-full bg-slate-200/60 dark:bg-slate-800/70" />
          </div>
        </div>
      )}

      <figcaption className="flex-1 p-4 sm:p-5">
        <p className="text-[14.5px] font-semibold tracking-tight text-[#0f172a] dark:text-[#f1f5f9]">
          {shot.number}. {shot.title}
        </p>
        <p className="mt-1.5 text-[13px] leading-relaxed text-[#475569] dark:text-[#94a3b8]">
          {shot.caption}
        </p>
      </figcaption>
    </figure>
  );
}
