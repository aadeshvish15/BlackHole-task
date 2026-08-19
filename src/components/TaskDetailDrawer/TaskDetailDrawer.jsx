// src/components/TaskDetailDrawer/TaskDetailDrawer.jsx
//
// Slide-over drawer showing full task detail.

import { useTask, useUpdateTaskStatus } from "../../hooks/useWorkflowQueries";
import { useWorkspaceStore } from "../../store/workspaceStore";
import StatusUpdateControl from "./StatusUpdateControl";
import AssignmentPanel from "../AssignmentPanel/AssignmentPanel";

const PRIORITY_STYLES = {
  high: "bg-rose-100 text-rose-700",
  medium: "bg-amber-100 text-amber-700",
  low: "bg-slate-100 text-slate-600",
};

export default function TaskDetailDrawer({ workflowId }) {
  const openTaskId = useWorkspaceStore((s) => s.openTaskId);
  const closeTaskDrawer = useWorkspaceStore((s) => s.closeTaskDrawer);

  const { data: task, isLoading, isError, error, refetch } = useTask(openTaskId);
  const updateStatus = useUpdateTaskStatus(workflowId);

  if (!openTaskId) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-slate-900/20"
        onClick={closeTaskDrawer}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Task detail"
        className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col gap-4 overflow-y-auto border-l border-slate-200 bg-white p-6 shadow-xl"
      >
        <button
          type="button"
          onClick={closeTaskDrawer}
          aria-label="Close task detail"
          className="ml-auto flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600"
        >
          ×
        </button>

        {isLoading && (
          <div role="status" aria-live="polite" className="space-y-3">
            <div className="h-6 w-2/3 animate-pulse rounded bg-slate-100" />
            <div className="h-16 animate-pulse rounded bg-slate-100" />
            <span className="sr-only">Loading task…</span>
          </div>
        )}

        {isError && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 p-4" role="alert">
            <p className="text-sm text-rose-700">
              Couldn't load this task{error?.status ? ` (${error.status})` : ""}.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-2 text-sm font-medium text-rose-700 underline underline-offset-2 hover:text-rose-800"
            >
              Retry
            </button>
          </div>
        )}

        {task && (
          <>
            <div>
              <h2 className="text-lg font-semibold text-slate-900">{task.title}</h2>
              <span
                className={`mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${PRIORITY_STYLES[task.priority]}`}
              >
                {task.priority} priority
              </span>
              <p className="mt-3 text-sm text-slate-600">{task.description}</p>
            </div>

            <div className="space-y-4 border-t border-slate-100 pt-4">
              <StatusUpdateControl
                currentStatus={task.status}
                disabled={updateStatus.isPending}
                onChange={(status) => updateStatus.mutate({ taskId: task.id, status })}
              />

              <AssignmentPanel
                workflowId={workflowId}
                taskId={task.id}
                assigneeId={task.assigneeId}
              />
            </div>

            <dl className="border-t border-slate-100 pt-4 text-xs text-slate-400">
              <div className="flex justify-between py-0.5">
                <dt>Last updated</dt>
                <dd>{new Date(task.updatedAt).toLocaleString()}</dd>
              </div>
            </dl>
          </>
        )}
      </div>
    </>
  );
}
