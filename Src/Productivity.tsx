import { weekStats } from "../lib/tasks";
import type { Task } from "../types";

export function Productivity({ tasks }: { tasks: Task[] }) {
  const week = weekStats(tasks);
  const max = Math.max(1, ...week.map((d) => d.count));
  const open = tasks.filter((t) => t.completedAt === null).length;

  return (
    <section aria-label="Productivity" className="rounded-xl bg-ink p-5 text-white">
      <p><strong data-testid="today" className="mr-2 text-5xl">{week[6].count}</strong>done today</p>
      <p className="mt-1 text-sm text-slate-300">{open} still open</p>
      <h2 className="mt-6 text-sm font-medium">Last 7 days</h2>
      <ul className="mt-2 flex h-32 items-end gap-2">
        {week.map((d) => (
          <li key={d.key} className="flex h-full flex-1 flex-col items-center justify-end gap-1 text-xs">
            <span>{d.count}</span>
            <span aria-hidden className="w-full rounded-sm bg-emerald-300" style={{ height: `${(d.count / max) * 70}%`, minHeight: 2 }} />
            <span className="text-slate-300">{d.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
