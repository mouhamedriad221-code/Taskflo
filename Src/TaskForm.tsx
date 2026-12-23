import { useState, type FormEvent } from "react";
import type { Priority, TaskInput } from "../types";

interface Props {
  initial?: TaskInput;
  submitLabel: string;
  onSubmit: (input: TaskInput) => void;
  onCancel?: () => void;
}

const EMPTY: TaskInput = { title: "", notes: "", priority: "medium" };

export function TaskForm({ initial = EMPTY, submitLabel, onSubmit, onCancel }: Props) {
  const [form, setForm] = useState<TaskInput>(initial);
  const title = form.title.trim();

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!title) return;
    onSubmit({ title, notes: form.notes.trim(), priority: form.priority });
    setForm(EMPTY);
  }

  return (
    <form onSubmit={submit} className="grid w-full gap-2">
      <input className="field" aria-label="Task title" placeholder="What needs to be done?" maxLength={120}
        value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
      <textarea className="field resize-y" aria-label="Notes" placeholder="Notes (optional)" rows={2} maxLength={1000}
        value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
      <div className="flex flex-wrap items-center justify-end gap-2">
        <select className="field mr-auto w-auto" aria-label="Priority" value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value as Priority })}>
          <option value="high">High priority</option>
          <option value="medium">Medium priority</option>
          <option value="low">Low priority</option>
        </select>
        {onCancel && <button type="button" className="btn" onClick={onCancel}>Cancel</button>}
        <button className="btn-primary" disabled={!title}>{submitLabel}</button>
      </div>
    </form>
  );
}
