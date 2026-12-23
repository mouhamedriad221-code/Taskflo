import type { Filters, Status } from "../types";

const STATUSES: Status[] = ["all", "active", "done"];

export function FilterBar({ filters, onChange }: { filters: Filters; onChange: (f: Filters) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <input type="search" className="field min-w-40 flex-1" aria-label="Search tasks" placeholder="Search tasks"
        value={filters.query} onChange={(e) => onChange({ ...filters, query: e.target.value })} />
      <select className="field w-auto" aria-label="Filter by priority" value={filters.priority}
        onChange={(e) => onChange({ ...filters, priority: e.target.value as Filters["priority"] })}>
        <option value="all">All priorities</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <div className="flex gap-1" role="group" aria-label="Filter by status">
        {STATUSES.map((s) => (
          <button key={s} aria-pressed={filters.status === s} onClick={() => onChange({ ...filters, status: s })}
            className={`btn capitalize ${filters.status === s ? "bg-ink text-white" : ""}`}>{s}</button>
        ))}
      </div>
    </div>
  );
}
