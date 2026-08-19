// src/mocks/workflowMockData.js
//
// In-memory mock dataset for the Workflow Workspace.
// This stands in for the real SETU PMC backend until it's wired up
// post-Test-3. Shapes here ARE the contract — see adapters/workflowApi.js
// for the documented request/response shapes each function returns.

export const TASK_STATUSES = ["todo", "in_progress", "in_review", "done"];

let workflows = [
  {
    id: "wf_001",
    name: "Candidate Onboarding Pipeline",
    description: "Track PMC candidates from intake through offer.",
    ownerId: "user_1",
    status: "active",
    createdAt: "2026-07-01T09:00:00Z",
    milestones: [
      { id: "m_1", title: "Foundation Build", dueDate: "2026-08-15", status: "in_progress" },
      { id: "m_2", title: "Integration", dueDate: "2026-08-29", status: "not_started" },
      { id: "m_3", title: "Handover", dueDate: "2026-09-05", status: "not_started" },
    ],
  },
  {
    id: "wf_002",
    name: "Q3 Marketplace Hackathon Prep",
    description: "Buyer + supplier prototype workstream.",
    ownerId: "user_2",
    status: "active",
    createdAt: "2026-07-10T09:00:00Z",
    milestones: [
      { id: "m_4", title: "MVP Demo", dueDate: "2026-08-20", status: "not_started" },
    ],
  },
];

let tasks = [
  {
    id: "task_1",
    workflowId: "wf_001",
    title: "Scaffold Workflow Workspace adapter layer",
    description: "Build mock adapter + TanStack Query hooks per Test 1 spec.",
    status: "in_progress",
    assigneeId: "user_1",
    priority: "high",
    createdAt: "2026-08-08T10:00:00Z",
    updatedAt: "2026-08-10T08:00:00Z",
  },
  {
    id: "task_2",
    workflowId: "wf_001",
    title: "Build Task Board Kanban UI",
    description: "Column-based board with drag support.",
    status: "todo",
    assigneeId: "user_1",
    priority: "high",
    createdAt: "2026-08-08T10:05:00Z",
    updatedAt: "2026-08-08T10:05:00Z",
  },
  {
    id: "task_3",
    workflowId: "wf_001",
    title: "Write ARCHITECTURE.md",
    description: "Document component hierarchy and state flow.",
    status: "todo",
    assigneeId: null,
    priority: "medium",
    createdAt: "2026-08-08T10:10:00Z",
    updatedAt: "2026-08-08T10:10:00Z",
  },
  {
    id: "task_4",
    workflowId: "wf_001",
    title: "Review design system tokens",
    description: "Audit existing shadcn/ui theme before building new components.",
    status: "done",
    assigneeId: "user_1",
    priority: "medium",
    createdAt: "2026-08-05T09:00:00Z",
    updatedAt: "2026-08-07T09:00:00Z",
  },
];

let activity = [
  { id: "act_1", workflowId: "wf_001", taskId: "task_4", type: "status_change", detail: "todo → done", actorId: "user_1", timestamp: "2026-08-07T09:00:00Z" },
  { id: "act_2", workflowId: "wf_001", taskId: "task_1", type: "status_change", detail: "todo → in_progress", actorId: "user_1", timestamp: "2026-08-10T08:00:00Z" },
  { id: "act_3", workflowId: "wf_001", taskId: "task_1", type: "assignment", detail: "assigned to user_1", actorId: "user_1", timestamp: "2026-08-08T10:00:00Z" },
];

let users = [
  { id: "user_1", name: "Aadesh Vishwakarma", role: "Frontend Engineer (Candidate)" },
  { id: "user_2", name: "Priya Shah", role: "Product Owner" },
];

// Simple mutable-store helpers so mutations "persist" for the session.
export const _db = {
  getWorkflows: () => workflows,
  getWorkflow: (id) => workflows.find((w) => w.id === id),
  getTasks: (workflowId) => tasks.filter((t) => t.workflowId === workflowId),
  getTask: (id) => tasks.find((t) => t.id === id),
  updateTask: (id, patch) => {
    tasks = tasks.map((t) => (t.id === id ? { ...t, ...patch, updatedAt: new Date().toISOString() } : t));
    return tasks.find((t) => t.id === id);
  },
  getActivity: (workflowId) => activity.filter((a) => a.workflowId === workflowId),
  addActivity: (entry) => {
    const newEntry = { id: `act_${activity.length + 1}`, timestamp: new Date().toISOString(), ...entry };
    activity = [newEntry, ...activity];
    return newEntry;
  },
  getUsers: () => users,
  getUser: (id) => users.find((u) => u.id === id),
};
