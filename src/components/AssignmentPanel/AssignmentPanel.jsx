// src/components/AssignmentPanel/AssignmentPanel.jsx
//
// Reusable assignee picker for a task.

import { useUsers, useAssignTask } from "../../hooks/useWorkflowQueries";

export default function AssignmentPanel({ workflowId, taskId, assigneeId }) {
  const { data: users, isLoading: usersLoading, isError: usersError } = useUsers();
  const assignTask = useAssignTask(workflowId);

  if (usersLoading) {
    return (
      <div role="status" aria-live="polite">
        <span className="sr-only">Loading assignees…</span>
        <div className="h-9 w-48 animate-pulse rounded-md bg-slate-100" />
      </div>
    );
  }

  if (usersError) {
    return (
      <p className="text-sm text-rose-700" role="alert">
        Couldn't load team members.
      </p>
    );
  }

  return (
    <div>
      <label htmlFor="assignment-select" className="mb-1 block text-xs font-medium text-slate-500">
        Assigned to
      </label>
      <select
        id="assignment-select"
        value={assigneeId ?? ""}
        disabled={assignTask.isPending}
        onChange={(e) => assignTask.mutate({ taskId, assigneeId: e.target.value || null })}
        className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 disabled:opacity-50"
      >
        <option value="">Unassigned</option>
        {users?.map((u) => (
          <option key={u.id} value={u.id}>
            {u.name} — {u.role}
          </option>
        ))}
      </select>
      {assignTask.isPending && <span className="ml-2 text-xs text-slate-400">Saving…</span>}
      {assignTask.isError && (
        <p className="mt-1 text-xs text-rose-600" role="alert">
          Couldn't update assignment. Try again.
        </p>
      )}
    </div>
  );
}
