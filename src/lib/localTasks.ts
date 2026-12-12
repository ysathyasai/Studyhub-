export type TaskFilter = 'all' | 'open' | 'done';
export type Task = { id: number; title: string; completed: boolean };
export type TaskList = { tasks: Task[]; nextId: number };

export function emptyTaskList(): TaskList {
  return { tasks: [], nextId: 1 };
}

export function saveTask(list: TaskList, title: string, id?: number): TaskList {
  const cleaned = title.trim();
  if (!cleaned || cleaned.length > 120) return list;
  if (id === undefined) {
    return { nextId: list.nextId + 1, tasks: [...list.tasks, { id: list.nextId, title: cleaned, completed: false }] };
  }
  if (!list.tasks.some(task => task.id === id)) return list;
  return { ...list, tasks: list.tasks.map(task => task.id === id ? { ...task, title: cleaned } : task) };
}

export function toggleTask(list: TaskList, id: number): TaskList {
  return { ...list, tasks: list.tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  ) };
}

export function removeTask(list: TaskList, id: number): TaskList {
  return { ...list, tasks: list.tasks.filter(task => task.id !== id) };
}

export function shownTasks(list: TaskList, filter: TaskFilter): Task[] {
  if (filter === 'all') return list.tasks;
  return list.tasks.filter(task => task.completed === (filter === 'done'));
}
