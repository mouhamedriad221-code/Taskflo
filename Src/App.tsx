import { useState } from "react";
import { FilterBar } from "./components/FilterBar";
import { Productivity } from "./components/Productivity";
import { TaskForm } from "./components/TaskForm";
import { TaskItem } from "./components/TaskItem";
import { useTasks } from "./hooks/useTasks";
import { selectTasks } from "./lib/tasks";
import type { Filters } from "./types";

export default function App() {
  const { tasks, warning, add, update, toggle, remove } = useTasks();
  const [filters, setFilters] = useState<Filters>({ query: "", status: "all", priority: "all" });
  const visible = selectTasks(tasks, filters);

  return (
    <div className="min-h-screen bg-mist font-sans text-ink">
      <header className="mx-auto max-w-5xl px-4 pt-6">
        <h1 className="text-2xl font-bold">TaskFlow</h1>
      </header>
      {warning && <p role="alert" className="mx-auto mt-3 max-w-5xl px-4 text-red-700">{warning}</p>}
      <main className="mx-auto grid max-w-5xl gap-6 px-4 py-6 lg:grid-cols-[1fr_18rem] lg:items-start">
        <aside className="lg:order-2"><Productivity tasks={tasks} /></aside>
        <div className="grid min-w-0 gap-4">
          <div className="rounded-xl border border-line bg-white p-4">
            <TaskForm submitLabel="Add task" onSubmit={add} />
          </div>
          <FilterBar filters={filters} onChange={setFilters} />
          {visible.length ? (
            <ul className="divide-y divide-line rounded-xl border border-line bg-white">
              {visible.map((t) => (
                <TaskItem key={t.id} task={t} onToggle={() => toggle(t.id)}
                  onSave={(input) => update(t.id, input)} onDelete={() => remove(t.id)} />
              ))}
            </ul>
          ) : (
            <p className="py-8 text-center text-slate-600">
              {tasks.length ? "No tasks match these filters." : "No tasks yet. Add your first one above."}
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
