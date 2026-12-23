import type { Task } from "../types";

export const STORAGE_KEY = "taskflow.tasks.v1";

function isTask(v: unknown): v is Task {
  const t = v as Task;
  return !!t && typeof t.id === "string" && typeof t.title === "string" && typeof t.notes === "string" &&
    ["high", "medium", "low"].includes(t.priority) && typeof t.createdAt === "number" &&
    (t.completedAt === null || typeof t.completedAt === "number");
}

export interface Loaded { tasks: Task[]; warning: string; canSave: boolean }

export function loadTasks(): Loaded {
  let raw: string | null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    return { tasks: [], canSave: false, warning: "Browser storage is blocked, so changes will not be saved." };
  }
  if (raw === null) return { tasks: [], warning: "", canSave: true };

  let data: unknown;
  try { data = JSON.parse(raw); } catch { data = null; }
  const tasks = Array.isArray(data) ? data.filter(isTask) : [];
  if (Array.isArray(data) && tasks.length === data.length) return { tasks, warning: "", canSave: true };

  // Keep the original before anything overwrites it.
  try {
    localStorage.setItem(`${STORAGE_KEY}.backup`, raw);
    return { tasks, canSave: true, warning: "Some saved data was unreadable. A backup copy was kept in this browser." };
  } catch {
    return { tasks, canSave: false, warning: "Saved data is damaged and could not be backed up. Changes will not be saved." };
  }
}

export function saveTasks(tasks: Task[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch {
    return false;
  }
}
