// src/components/ActivityTimeline/ActivityTimeline.jsx
//
// Reusable, read-only activity feed for a workflow.

import { useActivity, useUsers } from "../../hooks/useWorkflowQueries";

const TYPE_LABELS = {
  status_change: "Status change",
  assignment: "Assignment",
  comment: "Comment",
};

const TYPE_DOT = {
  status_change: "bg-amber-500",
  assignment: "bg-indigo-500",
  comment: "bg-slate-400",
};

function formatTimestamp(iso) {
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}

export default function ActivityTimeline({ workflowId }) {
  const { data: activity, isLoading, isError, error, refetch } = useActivity(workflowId);
  const { data: users } = useUsers();

  function actorName(actorId) {
    if (actorId === "system") return "System";
    return users?.find((u) => u.id === actorId)?.name ?? actorId;
  }

  if (isLoading) {
    return (
      <div className="space-y-2" role="status" aria-live="polite">
        <div className="h-10 animate-pulse rounded-md bg-slate-100" />
        <div className="h-10 animate-pulse rounded-md bg-slate-100" />
        <div className="h-10 animate-pulse rounded-md bg-slate-100" />
        <span className="sr-only">Loading activity…</span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-lg border border-rose-200 bg-rose-50 p-4" role="alert">
        <p className="text-sm text-rose-700">
          Couldn't load activity{error?.status ? ` (${error.status})` : ""}.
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

  if (!activity || activity.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 p-4 text-center">
        <p className="text-sm text-slate-500">No activity yet.</p>
      </div>
    );
  }

  return (
    <ol className="space-y-3" aria-label="Activity timeline">
      {activity.map((entry) => (
        <li key={entry.id} className="flex items-start gap-3">
          <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${TYPE_DOT[entry.type]}`} />
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-sm">
              <span className="font-medium text-slate-900">{TYPE_LABELS[entry.type] ?? entry.type}</span>
              <span className="text-slate-500">{entry.detail}</span>
            </div>
            <div className="text-xs text-slate-400">
              {actorName(entry.actorId)} · {formatTimestamp(entry.timestamp)}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
