import type { Filters, Task, TaskInput } from "../types";

const RANK = { high: 0, medium: 1, low: 2 };

export function createTask(input: TaskInput, now = Date.now()): Task {
  // Not crypto.randomUUID: it is missing on plain-HTTP LAN addresses (phone testing).
  const id = `${now.toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  return { ...input, id, createdAt: now, completedAt: null };
}

export const updateTask = (tasks: Task[], id: string, input: TaskInput) =>
  tasks.map((t) => (t.id === id ? { ...t, ...input } : t));

export const toggleTask = (tasks: Task[], id: string, now = Date.now()) =>
  tasks.map((t) => (t.id === id ? { ...t, completedAt: t.completedAt === null ? now : null } : t));

export const removeTask = (tasks: Task[], id: string) => tasks.filter((t) => t.id !== id);

/** Filtered copy: open tasks first, then by priority, then newest. */
export function selectTasks(tasks: Task[], { query, status, priority }: Filters) {
  const q = query.trim().toLowerCase();
  return tasks
    .filter((t) =>
      (status === "all" || (status === "done") === (t.completedAt !== null)) &&
      (priority === "all" || t.priority === priority) &&
      `${t.title} ${t.notes}`.toLowerCase().includes(q))
    .sort((a, b) =>
      Number(a.completedAt !== null) - Number(b.completedAt !== null) ||
      RANK[a.priority] - RANK[b.priority] ||
      b.createdAt - a.createdAt);
}

/** Completed tasks per local calendar day, oldest first, ending today. */
export function weekStats(tasks: Task[], now = new Date()) {
  return Array.from({ length: 7 }, (_, i) => {
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6 + i);
    const key = day.toDateString();
    const count = tasks.filter((t) => t.completedAt !== null && new Date(t.completedAt).toDateString() === key).length;
    return { key, label: day.toLocaleDateString("en", { weekday: "short" }), count };
  });
}
