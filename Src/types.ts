export type Priority = "high" | "medium" | "low";
export type Status = "all" | "active" | "done";

export interface Task {
  id: string;
  title: string;
  notes: string;
  priority: Priority;
  createdAt: number;
  completedAt: number | null;
}

export type TaskInput = Pick<Task, "title" | "notes" | "priority">;

export interface Filters {
  query: string;
  status: Status;
  priority: Priority | "all";
}
