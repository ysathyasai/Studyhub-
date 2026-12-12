import React, { useRef, useState } from 'react';
import {
  emptyTaskList, removeTask, saveTask, shownTasks, toggleTask,
  type Task, type TaskFilter
} from '../lib/localTasks';

export default function TodoListsPage() {
  const [list, setList] = useState(emptyTaskList);
  const [title, setTitle] = useState('');
  const [editingId, setEditingId] = useState<number | undefined>();
  const [filter, setFilter] = useState<TaskFilter>('all');
  const [message, setMessage] = useState('');
  const titleField = useRef<HTMLInputElement>(null);
  const tasks = shownTasks(list, filter);

  function cancelEdit() {
    setEditingId(undefined);
    setTitle('');
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = saveTask(list, title, editingId);
    if (next === list) {
      setMessage('Enter a task title of up to 120 characters.');
      titleField.current?.focus();
      return;
    }
    setList(next);
    if (editingId === undefined) setFilter('all');
    setMessage(editingId === undefined ? 'Task added.' : 'Task updated.');
    cancelEdit();
    titleField.current?.focus();
  }

  function edit(task: Task) {
    setEditingId(task.id);
    setTitle(task.title);
    setMessage('');
    titleField.current?.focus();
  }

  return (
    <section className="p-6">
      <h2>To-do list</h2>
      <p>Tasks stay on this page and reset when you leave or reload. Nothing is stored or synced.</p>
      <form onSubmit={submit}>
        <label htmlFor="local-task-title">Task title</label>
        <input id="local-task-title" ref={titleField} required maxLength={120} value={title}
          onChange={event => { setTitle(event.target.value); setMessage(''); }} />
        <button type="submit">{editingId === undefined ? 'Add task' : 'Save changes'}</button>
        {editingId !== undefined && <button type="button" onClick={cancelEdit}>Cancel edit</button>}
      </form>
      <p role="status">{message}</p>
      <label htmlFor="local-task-filter">Show tasks</label>
      <select id="local-task-filter" value={filter} onChange={event => {
        const value = event.target.value;
        if (value === 'all' || value === 'open' || value === 'done') setFilter(value);
      }}>
        <option value="all">All</option>
        <option value="open">Open</option>
        <option value="done">Completed</option>
      </select>
      <p>{list.tasks.filter(task => task.completed).length} of {list.tasks.length} completed</p>
      {tasks.length === 0 ? <p>No tasks in this view.</p> : (
        <ul>
          {tasks.map(task => (
            <li key={task.id}>
              <label>
                <input type="checkbox" checked={task.completed} onChange={() =>
                  setList(current => toggleTask(current, task.id))
                } />
                {task.title}
              </label>
              <button type="button" aria-label={'Edit ' + task.title} onClick={() => edit(task)}>Edit</button>
              <button type="button" aria-label={'Remove ' + task.title} onClick={() => {
                setList(current => removeTask(current, task.id));
                if (editingId === task.id) cancelEdit();
                setMessage('Task removed.');
                titleField.current?.focus();
              }}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
