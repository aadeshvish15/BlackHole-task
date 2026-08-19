// src/components/TaskDetailDrawer/StatusUpdateControl.jsx
//
// Small reusable control for changing a task's status.

import { TASK_STATUSES } from "../../mocks/workflowMockData";

const STATUS_LABELS = {
  todo: "To Do",
  in_progress: "In Progress",
  in_review: "In Review",
  done: "Done",
};

export default function StatusUpdateControl({ currentStatus, onChange, disabled }) {
  return (
    <div role="group" aria-label="Update status">
      <label htmlFor="status-update-select" className="mb-1 block text-xs font-medium text-slate-500">
        Status
      </label>
      <div className="flex items-center gap-2">
        <select
          id="status-update-select"
          value={currentStatus}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 disabled:opacity-50"
        >
          {TASK_STATUSES.map((status) => (
            <option key={status} value={status}>
              {STATUS_LABELS[status]}
            </option>
          ))}
        </select>
        {disabled && <span className="text-xs text-slate-400">Saving…</span>}
      </div>
    </div>
  );
}
