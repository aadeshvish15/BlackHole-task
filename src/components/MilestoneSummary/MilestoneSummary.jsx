// src/components/MilestoneSummary/MilestoneSummary.jsx
//
// Reusable summary of a workflow's milestones.

import { useWorkflow } from "../../hooks/useWorkflowQueries";

const STATUS_LABELS = {
  not_started: "Not started",
  in_progress: "In progress",
  done: "Done",
};

const STATUS_STYLES = {
  not_started: "bg-slate-100 text-slate-600",
  in_progress: "bg-amber-100 text-amber-700",
  done: "bg-emerald-100 text-emerald-700",
};

export default function MilestoneSummary({ workflowId }) {
  const { data: workflow, isLoading, isError, error, refetch } = useWorkflow(workflowId);

  if (isLoading) {
    return (
      <div className="space-y-2" role="status" aria-live="polite">
        <div className="h-10 animate-pulse rounded-md bg-slate-100" />
        <div className="h-10 animate-pulse rounded-md bg-slate-100" />
        <span className="sr-only">Loading milestones…</span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg border border-rose-200 bg-rose-50 p-4" role="alert">
        <p className="text-sm text-rose-700">
          Couldn't load milestones{error?.status ? ` (${error.status})` : ""}.
        </p>
        <button
          type="button"
          onClick={() => refetch()}
          className="mt-2 text-sm font-medium text-rose-700 underline underline-offset-2 hover:text-rose-800"
        >
          Retry
        </button>
      </div>
    );
  }

  const milestones = workflow?.milestones ?? [];

  if (milestones.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 p-4 text-center">
        <p className="text-sm text-slate-500">No milestones defined for this workflow.</p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-slate-100 rounded-lg border border-slate-200 bg-white" role="list" aria-label="Milestones">
      {milestones.map((m) => (
        <li key={m.id} className="flex items-center justify-between gap-3 px-4 py-3">
          <span className="text-sm font-medium text-slate-900">{m.title}</span>
          <span className="text-xs text-slate-400">Due {m.dueDate}</span>
          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_STYLES[m.status]}`}>
            {STATUS_LABELS[m.status] ?? m.status}
          </span>
        </li>
      ))}
    </ul>
  );
}
