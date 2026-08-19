# Workflow Workspace — Foundation Scaffold

Reusable Workflow Workspace pieces for the SETU PMC platform (BHIV 7-4-3,
Test 1 of 3). This scaffold currently runs entirely on **mock data** — real
API integration is deferred until after Test 3.

## Layers, and why each exists

```
src/
  mocks/workflowMockData.js   ← fake in-memory "database"
  adapters/workflowApi.js     ← documented contract; ONLY file to change
                                 when real APIs land
  hooks/useWorkflowQueries.js ← TanStack Query hooks; components call these
  store/workspaceStore.js     ← Zustand; UI-only state (no server data)
  components/                 ← UI, imports hooks + store, never the adapter directly
```

The rule that keeps this swappable: **components never import the adapter
or mock data directly.** They only ever call a hook from
`useWorkflowQueries.js`. When real endpoints exist, only
`adapters/workflowApi.js` changes — every function keeps its exact name
and return shape (documented in JSDoc above each one), so nothing
upstream needs to be touched.

## What's implemented

All eight required pieces, each following the same pattern — pull server
data via a hook, pull UI state via the store, render loading/error/empty
explicitly:

- `WorkflowList.jsx` — entry point; selecting a workflow sets
  `selectedWorkflowId` in the store.
- `WorkflowDetail.jsx` — composed page: header + milestones + task board
  + activity timeline + drawer overlay. Reads `selectedWorkflowId` from
  the store, takes no props, so it drops into any layout.
- `TaskBoard.jsx` — Kanban board with drag-to-update-status, opens the
  drawer on card click.
- `TaskDetailDrawer.jsx` — slide-over detail view; composes
  `StatusUpdateControl` and `AssignmentPanel` rather than duplicating
  their logic.
- `StatusUpdateControl.jsx` — small reusable status `<select>`, usable
  standalone (e.g. inline in a board card) or inside the drawer.
- `AssignmentPanel.jsx` — assignee picker, calls `useAssignTask`.
- `MilestoneSummary.jsx` — read-only milestone list for a workflow.
- `ActivityTimeline.jsx` — read-only activity feed, resolves actor names
  via `useUsers`.

## Suggested composition (routes)

```
/workflows            -> WorkflowList
/workflows/:id         -> WorkflowDetail (sets selectedWorkflowId first)
```

`WorkflowDetail` internally renders `TaskBoard`, `MilestoneSummary`,
`ActivityTimeline`, and `TaskDetailDrawer` — no separate routes needed
for those.

## Setup

See `SETUP.md` for installing and wiring up Zustand + TanStack Query in
the host repo.

## Swapping in real APIs (post–Test 3)

1. Open `adapters/workflowApi.js`.
2. Replace each function body with a real `fetch`/axios call that hits
   the actual SETU PMC endpoint.
3. Keep the return shape identical to what's documented in that
   function's JSDoc.
4. Delete `mocks/workflowMockData.js` once nothing imports it.

No changes needed in `hooks/`, `store/`, or `components/`.
