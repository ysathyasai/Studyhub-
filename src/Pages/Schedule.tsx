import React, { useRef, useState } from 'react';
import {
  daysInWeek, eventsOn, formatDay, localDateKey, makeEvent, replaceEvent, shiftDate, type LocalEvent
} from '../lib/localSchedule';

type EventFields = Pick<LocalEvent, 'title' | 'date' | 'time'>;

export default function SchedulePage() {
  const today = localDateKey(new Date());
  const [week, setWeek] = useState(today);
  const [events, setEvents] = useState<LocalEvent[]>([]);
  const [nextId, setNextId] = useState(1);
  const [draft, setDraft] = useState<EventFields>({ title: '', date: today, time: '' });
  const [editing, setEditing] = useState<LocalEvent | null>(null);
  const [message, setMessage] = useState('');
  const titleField = useRef<HTMLInputElement>(null);
  const fields = editing ?? draft;
  const days = daysInWeek(week);

  function updateField(field: keyof EventFields, value: string) {
    if (editing) setEditing(current => current ? { ...current, [field]: value } : current);
    else setDraft(current => ({ ...current, [field]: value }));
    setMessage('');
  }

  function submitEvent(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const entry = makeEvent(editing?.id ?? nextId, fields.title, fields.date, fields.time);
    if (!entry) {
      setMessage('Enter an event title and a valid date and time.');
      return;
    }
    if (editing) {
      setEvents(current => replaceEvent(current, entry));
      setEditing(null);
      setMessage('Event updated on this page.');
    } else {
      setEvents(current => [...current, entry]);
      setNextId(id => id + 1);
      setDraft({ title: '', date: entry.date, time: '' });
      setMessage('Event added to this page.');
    }
    setWeek(entry.date);
    titleField.current?.focus();
  }

  return (
    <section className="p-6">
      <h2>Weekly schedule</h2>
      <p>Events stay on this page and reset when you leave or reload. No calendar is synced.</p>
      <div aria-label="Week navigation" role="group">
        <button type="button" onClick={() => setWeek(current => shiftDate(current, -7))}>Previous week</button>
        <button type="button" onClick={() => setWeek(localDateKey(new Date()))}>Today</button>
        <button type="button" onClick={() => setWeek(current => shiftDate(current, 7))}>Next week</button>
      </div>
      <p aria-live="polite">{days[0]} to {days[6]}</p>

      <form onSubmit={submitEvent} aria-labelledby="schedule-form-title">
        <h3 id="schedule-form-title">{editing ? 'Edit event' : 'Add event'}</h3>
        <div>
          <label htmlFor="schedule-title">Event title</label>
          <input id="schedule-title" ref={titleField} required maxLength={120} value={fields.title}
            onChange={event => updateField('title', event.target.value)} />
        </div>
        <div>
          <label htmlFor="schedule-date">Date</label>
          <input id="schedule-date" type="date" required value={fields.date}
            onChange={event => updateField('date', event.target.value)} />
        </div>
        <div>
          <label htmlFor="schedule-time">Time (optional)</label>
          <input id="schedule-time" type="time" value={fields.time}
            onChange={event => updateField('time', event.target.value)} />
        </div>
        <button type="submit">{editing ? 'Save changes' : 'Add event'}</button>{' '}
        {editing && <button type="button" onClick={() => {
          setEditing(null);
          setMessage('Edit canceled. No event was changed.');
          titleField.current?.focus();
        }}>Cancel edit</button>}
      </form>
      <p role="status">{message}</p>

      {days.map(day => {
        const dailyEvents = eventsOn(events, day);
        return (
          <section key={day} aria-label={formatDay(day)}>
            <h3><time dateTime={day}>{formatDay(day)}</time></h3>
            {dailyEvents.length === 0 ? <p>No events.</p> : (
              <ul>
                {dailyEvents.map(event => (
                  <li key={event.id}>
                    {event.time && <time dateTime={event.time}>{event.time} </time>}
                    {event.title}{' '}
                    <button type="button" disabled={editing !== null} aria-label={'Edit ' + event.title} onClick={() => {
                      setEditing(event);
                      setMessage('');
                      titleField.current?.focus();
                    }}>Edit</button>{' '}
                    <button type="button" disabled={editing !== null} aria-label={'Remove ' + event.title} onClick={() => {
                      setEvents(current => current.filter(entry => entry.id !== event.id));
                      setMessage('Event removed.');
                    }}>Remove</button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </section>
  );
}
