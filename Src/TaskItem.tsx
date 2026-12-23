import { useState } from "react";
import type { Task, TaskInput } from "../types";
import { TaskForm } from "./TaskForm";

interface Props {
  task: Task;
  onToggle: () => void;
  onSave: (input: TaskInput) => void;
  onDelete: () => void;
}

const BADGE = { high: "bg-red-50 text-red-800", medium: "bg-amber-50 text-amber-800", low: "bg-slate-100 text-slate-700" };

export function TaskItem({ task, onToggle, onSave, onDelete }: Props) {
  const [editing, setEditing] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const done = task.completedAt !== null;

  if (editing)
    return (
      <li className="p-4">
        <TaskForm initial={task} submitLabel="Save changes" onCancel={() => setEditing(false)}
          onSubmit={(input) => { onSave(input); setEditing(false); }} />
      </li>
    );

  return (
    <li className="flex flex-wrap items-start gap-3 p-4">
      <input type="checkbox" className="mt-0.5 size-5 accent-accent" checked={done} onChange={onToggle}
        aria-label={`Mark “${task.title}” as ${done ? "not done" : "done"}`} />
      <div className="min-w-0 flex-1 basis-40 break-words">
        <p className={done ? "text-slate-500 line-through" : "font-medium"}>{task.title}</p>
        {task.notes && <p className="mt-1 whitespace-pre-wrap text-sm text-slate-600">{task.notes}</p>}
        <span className={`mt-2 inline-block rounded px-2 py-0.5 text-xs capitalize ${BADGE[task.priority]}`}>{task.priority}</span>
      </div>
      <div className="ml-auto flex gap-1">
        {confirming ? (
          <>
            <button className="btn text-red-700" onClick={onDelete}>Confirm delete</button>
            <button className="btn" onClick={() => setConfirming(false)}>Keep</button>
          </>
        ) : (
          <>
            <button className="btn" onClick={() => setEditing(true)}>Edit</button>
            <button className="btn" onClick={() => setConfirming(true)}>Delete</button>
          </>
        )}
      </div>
    </li>
  );
}
