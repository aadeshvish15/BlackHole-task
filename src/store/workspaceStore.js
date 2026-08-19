// src/store/workspaceStore.js
//
// Zustand store for UI-only state: which workflow is selected, whether
// the task detail drawer is open, and active board filters.
//
// IMPORTANT: server data (workflows, tasks, activity) is NOT stored here.
// That lives in TanStack Query's cache (see useWorkflowQueries.js).
// This store only holds state that has no server counterpart.

import { create } from "zustand";

export const useWorkspaceStore = create((set) => ({
  selectedWorkflowId: null,
  setSelectedWorkflowId: (id) => set({ selectedWorkflowId: id }),

  openTaskId: null, // drives the Task Detail Drawer
  openTaskDrawer: (taskId) => set({ openTaskId: taskId }),
  closeTaskDrawer: () => set({ openTaskId: null }),

  statusFilter: "all", // 'all' | 'todo' | 'in_progress' | 'in_review' | 'done'
  setStatusFilter: (status) => set({ statusFilter: status }),

  assigneeFilter: "all", // 'all' | userId
  setAssigneeFilter: (assigneeId) => set({ assigneeFilter: assigneeId }),
}));
