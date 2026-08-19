// src/adapters/workflowApi.js
//
// Adapter layer between the Workflow Workspace UI and the backend.
//
// WHY THIS EXISTS
// Real SETU PMC integration happens after Test 3. Until then, every
// function below returns mock data with an artificial delay to simulate
// network latency. Components and TanStack Query hooks call these
// functions and never touch fetch/axios or mock data directly — so
// swapping mock -> real is a change ONLY in this file.
//
// HOW TO SWAP IN THE REAL API LATER
// Replace the body of each function with a real request (fetch/axios)
// that resolves to the SAME shape documented in the JSDoc block above
// each function. Keep function signatures identical. Nothing in
// components/, hooks/, or store/ should need to change.
//
// CONTRACT CONVENTIONS
// - All functions are async and return Promises (mock or real, both awaitable).
// - Errors are thrown as Error objects with a `.status` property, mirroring
//   what a real HTTP client wrapper would normalize failed responses to.
// - IDs are strings everywhere.

import { _db } from "../mocks/workflowMockData";

const MOCK_DELAY_MS = 350;
const SIMULATE_ERRORS = false; // flip true locally to test error states

function delay(ms = MOCK_DELAY_MS) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function maybeThrow(context) {
  if (SIMULATE_ERRORS && Math.random() < 0.15) {
    const err = new Error(`Mock failure while ${context}`);
    err.status = 500;
    throw err;
  }
}

/**
 * GET /workflows
 * @returns {Promise<Array<{
 *   id: string, name: string, description: string, ownerId: string,
 *   status: 'active'|'archived', createdAt: string,
 *   milestones: Array<{ id: string, title: string, dueDate: string, status: string }>
 * }>>}
 */
export async function getWorkflows() {
  await delay();
  maybeThrow("fetching workflows");
  return _db.getWorkflows();
}

/**
 * GET /workflows/:id
 * @param {string} workflowId
 * @returns {Promise<object>} single workflow object, same shape as getWorkflows() items
 * @throws {Error} status 404 if not found
 */
export async function getWorkflow(workflowId) {
  await delay();
  maybeThrow("fetching workflow detail");
  const wf = _db.getWorkflow(workflowId);
  if (!wf) {
    const err = new Error(`Workflow ${workflowId} not found`);
    err.status = 404;
    throw err;
  }
  return wf;
}

/**
 * GET /workflows/:workflowId/tasks
 * @param {string} workflowId
 * @returns {Promise<Array<{
 *   id: string, workflowId: string, title: string, description: string,
 *   status: 'todo'|'in_progress'|'in_review'|'done',
 *   assigneeId: string|null, priority: 'low'|'medium'|'high',
 *   createdAt: string, updatedAt: string
 * }>>}
 */
export async function getTasks(workflowId) {
  await delay();
  maybeThrow("fetching tasks");
  return _db.getTasks(workflowId);
}

/**
 * GET /tasks/:id
 * @param {string} taskId
 * @returns {Promise<object>} single task, same shape as getTasks() items
 */
export async function getTask(taskId) {
  await delay();
  maybeThrow("fetching task detail");
  const task = _db.getTask(taskId);
  if (!task) {
    const err = new Error(`Task ${taskId} not found`);
    err.status = 404;
    throw err;
  }
  return task;
}

/**
 * PATCH /tasks/:id/status
 * @param {string} taskId
 * @param {string} status - one of 'todo'|'in_progress'|'in_review'|'done'
 * @returns {Promise<object>} updated task
 */
export async function updateTaskStatus(taskId, status) {
  await delay();
  maybeThrow("updating task status");
  const prev = _db.getTask(taskId);
  const updated = _db.updateTask(taskId, { status });
  _db.addActivity({
    workflowId: updated.workflowId,
    taskId,
    type: "status_change",
    detail: `${prev?.status ?? "unknown"} → ${status}`,
    actorId: updated.assigneeId ?? "system",
  });
  return updated;
}

/**
 * PATCH /tasks/:id/assignee
 * @param {string} taskId
 * @param {string|null} assigneeId
 * @returns {Promise<object>} updated task
 */
export async function assignTask(taskId, assigneeId) {
  await delay();
  maybeThrow("assigning task");
  const updated = _db.updateTask(taskId, { assigneeId });
  _db.addActivity({
    workflowId: updated.workflowId,
    taskId,
    type: "assignment",
    detail: assigneeId ? `assigned to ${assigneeId}` : "unassigned",
    actorId: assigneeId ?? "system",
  });
  return updated;
}

/**
 * GET /workflows/:workflowId/activity
 * @param {string} workflowId
 * @returns {Promise<Array<{
 *   id: string, workflowId: string, taskId: string,
 *   type: 'status_change'|'assignment'|'comment',
 *   detail: string, actorId: string, timestamp: string
 * }>>}
 */
export async function getActivity(workflowId) {
  await delay();
  maybeThrow("fetching activity timeline");
  return _db.getActivity(workflowId);
}

/**
 * GET /users
 * @returns {Promise<Array<{ id: string, name: string, role: string }>>}
 */
export async function getUsers() {
  await delay(150);
  return _db.getUsers();
}

// Single default export object mirrors how you'll likely import this
// elsewhere in the codebase (e.g. `import { workflowApi } from '...'`).
export const workflowApi = {
  getWorkflows,
  getWorkflow,
  getTasks,
  getTask,
  updateTaskStatus,
  assignTask,
  getActivity,
  getUsers,
};
