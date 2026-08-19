# Setup Notes — Zustand + TanStack Query + Tailwind CSS

## 1. Install

```bash
npm install zustand @tanstack/react-query
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

The last command creates `tailwind.config.js` and `postcss.config.js`.

## 2. Configure Tailwind's content paths

In `tailwind.config.js`, set `content` so Tailwind scans your source files:

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: { extend: {} },
  plugins: [],
};
```

## 3. Add the Tailwind directives to your CSS

In `src/index.css` (imported by `main.jsx`), replace the contents with:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

You can delete `App.css` — the components now use Tailwind utility classes
directly, no separate stylesheet needed.

## 4. Wrap the app in a QueryClientProvider (once, near the root)

```jsx
// main.jsx
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 30_000 },
  },
});

createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <App />
  </QueryClientProvider>
);
```

Note: create the instance with `new QueryClient(...)` — passing the bare
`QueryClient` class (not an instance) to the provider is a common mistake
and will break every hook silently with a "No QueryClient set" error.

## 5. Zustand needs no provider

Zustand stores are just imported and used directly — no wrapping
component needed:

```js
import { useWorkspaceStore } from "../../store/workspaceStore";
const openTaskId = useWorkspaceStore((s) => s.openTaskId);
```

## 6. Optional: React Query Devtools (recommended while building)

```bash
npm install @tanstack/react-query-devtools
```

```jsx
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
// inside QueryClientProvider, alongside the app:
<ReactQueryDevtools initialIsOpen={false} />
```

## 7. Verify

Run `npm run dev`. You should see a two-pane layout: a workflow list on
the left (styled cards, indigo highlight on selection), and on the right
a workflow's milestones, a 4-column Kanban board with colored priority
badges, and an activity feed. Dragging a card between columns should
show an indigo drop-zone highlight and update its status.
