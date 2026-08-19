// src/components/WorkflowList/WorkflowList.jsx
//
// Entry-point view: lists all workflows. Selecting one sets
// selectedWorkflowId in the Zustand store, which everything else
// (WorkflowDetail, TaskBoard, ActivityTimeline...) reads from.

import { useWorkflows } from "../../hooks/useWorkflowQueries";
import { useWorkspaceStore } from "../../store/workspaceStore";

export default function WorkflowList() {
  const { data: workflows, isLoading, isError, error, refetch } = useWorkflows();
  const selectedWorkflowId = useWorkspaceStore((s) => s.selectedWorkflowId);
  const setSelectedWorkflowId = useWorkspaceStore((s) => s.setSelectedWorkflowId);

  if (isLoading) {
    return (
      <div className="space-y-3" role="status" aria-live="polite">
        <div className="h-24 animate-pulse rounded-lg bg-slate-100" />
        <div className="h-24 animate-pulse rounded-lg bg-slate-100" />
        <span className="sr-only">Loading workflows…</span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg border border-rose-200 bg-rose-50 p-4" role="alert">
        <p className="text-sm text-rose-700">
          Couldn't load workflows{error?.status ? ` (${error.status})` : ""}.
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

  if (!workflows || workflows.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 p-6 text-center">
        <p className="text-sm text-slate-500">No workflows yet.</p>
      </div>
    );
  }

  return (
    <ul className="space-y-2" role="list">
      {workflows.map((wf) => {
        const isSelected = wf.id === selectedWorkflowId;
        const completedMilestones = wf.milestones.filter((m) => m.status === "done").length;

        return (
          <li key={wf.id}>
            <button
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedWorkflowId(wf.id)}
              className={`w-full rounded-lg border p-4 text-left transition-colors ${
                isSelected
                  ? "border-indigo-300 bg-indigo-50 ring-1 ring-indigo-300"
                  : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <div className="font-medium text-slate-900">{wf.name}</div>
              <div className="mt-1 line-clamp-2 text-sm text-slate-500">{wf.description}</div>
              <div className="mt-3 flex items-center gap-2 text-xs">
                <span
                  className={`rounded-full px-2 py-0.5 font-medium ${
                    wf.status === "active"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {wf.status}
                </span>
                <span className="text-slate-400">
                  {completedMilestones}/{wf.milestones.length} milestones
                </span>
              </div>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
