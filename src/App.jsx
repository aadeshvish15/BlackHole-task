import WorkflowList from "./components/WorkflowList/WorkflowList";
import WorkflowDetail from "./components/WorkflowDetail/WorkflowDetail";

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto flex max-w-7xl gap-8 px-6 py-8">
        <aside className="w-80 shrink-0">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
            Workflows
          </h2>
          <WorkflowList />
        </aside>
        <main className="min-w-0 flex-1">
          <WorkflowDetail />
        </main>
      </div>
    </div>
  );
}

export default App;
