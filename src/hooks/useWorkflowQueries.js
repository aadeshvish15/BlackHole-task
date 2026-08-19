// src/hooks/useWorkflowQueries.js
//
// TanStack Query hooks. Components call THESE, never the adapter directly.
// This is the only layer that knows about caching/query keys - the adapter
// doesn't know it's being cached, and components don't know they're using
// TanStack Query under the hood.

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { workflowApi } from "../adapters/workflowApi";

// Central place for query keys avoids typos causing cache misses.
export const workflowKeys = {
  all: ["workflows"],
  detail: (id) => ["workflows", id],
  tasks: (workflowId) => ["workflows", workflowId, "tasks"],
  task: (taskId) => ["tasks", taskId],
  activity: (workflowId) => ["workflows", workflowId, "activity"],
  users: ["users"],
};

export function useWorkflows() {
  return useQuery({
    queryKey: workflowKeys.all,
    queryFn: workflowApi.getWorkflows,
  });
}

export function useWorkflow(workflowId) {
  return useQuery({
    queryKey: workflowKeys.detail(workflowId),
    queryFn: () => workflowApi.getWorkflow(workflowId),
    enabled: Boolean(workflowId),
  });
}

export function useTasks(workflowId) {
  return useQuery({
    queryKey: workflowKeys.tasks(workflowId),
    queryFn: () => workflowApi.getTasks(workflowId),
    enabled: Boolean(workflowId),
  });
}

export function useTask(taskId) {
  return useQuery({
    queryKey: workflowKeys.task(taskId),
    queryFn: () => workflowApi.getTask(taskId),
    enabled: Boolean(taskId),
  });
}

export function useActivity(workflowId) {
  return useQuery({
    queryKey: workflowKeys.activity(workflowId),
    queryFn: () => workflowApi.getActivity(workflowId),
    enabled: Boolean(workflowId),
  });
}

export function useUsers() {
  return useQuery({
    queryKey: workflowKeys.users,
    queryFn: workflowApi.getUsers,
    staleTime: 5 * 60 * 1000, // users list changes rarely
  });
}

export function useUpdateTaskStatus(workflowId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ taskId, status }) => workflowApi.updateTaskStatus(taskId, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: workflowKeys.tasks(workflowId) });
      queryClient.invalidateQueries({ queryKey: workflowKeys.activity(workflowId) });
    },
  });
}

export function useAssignTask(workflowId) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ taskId, assigneeId }) => workflowApi.assignTask(taskId, assigneeId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: workflowKeys.tasks(workflowId) });
      queryClient.invalidateQueries({ queryKey: workflowKeys.activity(workflowId) });
    },
  });
}
