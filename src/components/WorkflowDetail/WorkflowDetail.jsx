// src/components/WorkflowDetail/WorkflowDetail.jsx
//
// Top-level composed view for a single workflow: header + milestones +
// task board + activity timeline + the task drawer overlay.

import { useWorkflow } from "../../hooks/useWorkflowQueries";
import { useWorkspaceStore } from "../../store/workspaceStore";
import MilestoneSummary from "../MilestoneSummary/MilestoneSummary";
import TaskBoard from "../TaskBoard/TaskBoard";
import ActivityTimeline from "../ActivityTimeline/ActivityTimeline";
import TaskDetailDrawer from "../TaskDetailDrawer/TaskDetailDrawer";

export default function WorkflowDetail() {
  const selectedWorkflowId = useWorkspaceStore((s) => s.selectedWorkflowId);
  const { data: workflow, isLoading, isError, error, refetch } = useWorkflow(selectedWorkflowId);

  if (!selectedWorkflowId) {
    return (
      <div className="flex h-64 items-center justify-center rounded-lg border border-dashed border-slate-300">
        <p className="text-sm text-slate-500">Select a workflow to see its details.</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="space-y-4" role="status" aria-live="polite">
        <div className="h-8 w-1/2 animate-pulse rounded bg-slate-100" />
        <div className="h-24 animate-pulse rounded-lg bg-slate-100" />
        <span className="sr-only">Loading workflow…</span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg border border-rose-200 bg-rose-50 p-4" role="alert">
        <p className="text-sm text-rose-700">
          Couldn't load this workflow{error?.status ? ` (${error.status})` : ""}.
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

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-xl font-semibold text-slate-900">{workflow.name}</h1>
        <p className="mt-1 text-sm text-slate-500">{workflow.description}</p>
      </header>

      <section aria-label="Milestones">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
          Milestones
        </h2>
        <MilestoneSummary workflowId={selectedWorkflowId} />
      </section>

      <section aria-label="Task board">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
          Tasks
        </h2>
        <TaskBoard workflowId={selectedWorkflowId} />
      </section>

      <section aria-label="Activity">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
          Activity
        </h2>
        <ActivityTimeline workflowId={selectedWorkflowId} />
      </section>

      <TaskDetailDrawer workflowId={selectedWorkflowId} />
    </div>
  );
}
