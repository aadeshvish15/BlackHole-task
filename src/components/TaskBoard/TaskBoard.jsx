// src/components/TaskBoard/TaskBoard.jsx
//
// Kanban-style Task Board. Reference implementation showing how a
// component should be wired: it calls hooks (useTasks, useUpdateTaskStatus)
// and the zustand store, never the adapter or mock data directly.

import { useMemo, useState } from "react";
import { useTasks, useUpdateTaskStatus } from "../../hooks/useWorkflowQueries";
import { useWorkspaceStore } from "../../store/workspaceStore";
import { TASK_STATUSES } from "../../mocks/workflowMockData";

const STATUS_LABELS = {
  todo: "To Do",
  in_progress: "In Progress",
  in_review: "In Review",
  done: "Done",
};

const STATUS_DOT = {
  todo: "bg-slate-400",
  in_progress: "bg-amber-500",
  in_review: "bg-blue-500",
  done: "bg-emerald-500",
};

const PRIORITY_STYLES = {
  high: "bg-rose-100 text-rose-700",
  medium: "bg-amber-100 text-amber-700",
  low: "bg-slate-100 text-slate-600",
};

export default function TaskBoard({ workflowId }) {
  const { data: tasks, isLoading, isError, error, refetch } = useTasks(workflowId);
  const updateStatus = useUpdateTaskStatus(workflowId);
  const openTaskDrawer = useWorkspaceStore((s) => s.openTaskDrawer);
  const [dragOverColumn, setDragOverColumn] = useState(null);

  const columns = useMemo(() => {
    if (!tasks) return {};
    return TASK_STATUSES.reduce((acc, status) => {
      acc[status] = tasks.filter((t) => t.status === status);
      return acc;
    }, {});
  }, [tasks]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" role="status" aria-live="polite">
        {TASK_STATUSES.map((status) => (
          <div key={status} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <div className="mb-3 text-sm font-medium text-slate-500">{STATUS_LABELS[status]}</div>
            <div className="mb-2 h-16 animate-pulse rounded-md bg-slate-200" />
            <div className="h-16 animate-pulse rounded-md bg-slate-200" />
          </div>
        ))}
        <span className="sr-only">Loading tasks…</span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg border border-rose-200 bg-rose-50 p-4" role="alert">
        <p className="text-sm text-rose-700">
          Couldn't load tasks{error?.status ? ` (${error.status})` : ""}.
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

  if (!tasks || tasks.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 p-6 text-center">
        <p className="text-sm text-slate-500">No tasks yet for this workflow.</p>
      </div>
    );
  }

  function handleDrop(taskId, newStatus) {
    updateStatus.mutate({ taskId, status: newStatus });
    setDragOverColumn(null);
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" role="group" aria-label="Task board">
      {TASK_STATUSES.map((status) => (
        <div
          key={status}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOverColumn(status);
          }}
          onDragLeave={() => setDragOverColumn((c) => (c === status ? null : c))}
          onDrop={(e) => {
            const taskId = e.dataTransfer.getData("text/task-id");
            if (taskId) handleDrop(taskId, status);
          }}
          className={`min-h-[120px] rounded-lg border p-3 transition-colors ${
            dragOverColumn === status
              ? "border-indigo-300 bg-indigo-50"
              : "border-slate-200 bg-slate-50"
          }`}
        >
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-600">
            <span className={`h-2 w-2 rounded-full ${STATUS_DOT[status]}`} />
            {STATUS_LABELS[status]}
            <span className="ml-auto text-xs font-normal text-slate-400">
              {columns[status]?.length ?? 0}
            </span>
          </div>

          <div className="space-y-2">
            {columns[status]?.map((task) => (
              <button
                key={task.id}
                type="button"
                draggable
                onDragStart={(e) => e.dataTransfer.setData("text/task-id", task.id)}
                onClick={() => openTaskDrawer(task.id)}
                aria-label={`Open task: ${task.title}`}
                className="w-full cursor-grab rounded-md border border-slate-200 bg-white p-3 text-left shadow-sm transition-shadow hover:shadow-md active:cursor-grabbing"
              >
                <div className="text-sm font-medium text-slate-900">{task.title}</div>
                <span
                  className={`mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${PRIORITY_STYLES[task.priority]}`}
                >
                  {task.priority}
                </span>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
