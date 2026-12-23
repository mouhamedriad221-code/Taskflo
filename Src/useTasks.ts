import { useEffect, useState } from "react";
import { loadTasks, saveTasks, STORAGE_KEY } from "../lib/storage";
import { createTask, removeTask, toggleTask, updateTask } from "../lib/tasks";
import type { TaskInput } from "../types";

export function useTasks() {
  const [initial] = useState(loadTasks);
  const [tasks, setTasks] = useState(initial.tasks);
  const [warning, setWarning] = useState(initial.warning);

  useEffect(() => {
    if (initial.canSave && !saveTasks(tasks)) setWarning("Could not save. Browser storage may be full.");
  }, [tasks, initial.canSave]);

  // Keep several open tabs from overwriting each other.
  useEffect(() => {
    const sync = (e: StorageEvent) => { if (e.key === STORAGE_KEY) setTasks(loadTasks().tasks); };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  return {
    tasks,
    warning,
    add: (input: TaskInput) => setTasks((all) => [...all, createTask(input)]),
    update: (id: string, input: TaskInput) => setTasks((all) => updateTask(all, id, input)),
    toggle: (id: string) => setTasks((all) => toggleTask(all, id)),
    remove: (id: string) => setTasks((all) => removeTask(all, id)),
  };
}
