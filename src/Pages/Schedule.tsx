import React, { useState } from 'react';
import {
  daysInWeek, eventsOn, formatDay, localDateKey, makeEvent, shiftDate, type LocalEvent
} from '../lib/localSchedule';

export default function SchedulePage() {
  const today = localDateKey(new Date());
  const [week, setWeek] = useState(today);
  const [events, setEvents] = useState<LocalEvent[]>([]);
  const [nextId, setNextId] = useState(1);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(today);
  const [time, setTime] = useState('');
  const [message, setMessage] = useState('');
  const days = daysInWeek(week);

  function addEvent(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const entry = makeEvent(nextId, title, date, time);
    if (!entry) {
      setMessage('Enter an event title and a valid date and time.');
      return;
    }
    setEvents(current => [...current, entry]);
    setNextId(nextId + 1);
    setWeek(entry.date);
    setTitle('');
    setTime('');
    setMessage('Event added to this page.');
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

      <form onSubmit={addEvent}>
        <div>
          <label htmlFor="schedule-title">Event title</label>
          <input id="schedule-title" required maxLength={120} value={title} onChange={event => setTitle(event.target.value)} />
        </div>
        <div>
          <label htmlFor="schedule-date">Date</label>
          <input id="schedule-date" type="date" required value={date} onChange={event => setDate(event.target.value)} />
        </div>
        <div>
          <label htmlFor="schedule-time">Time (optional)</label>
          <input id="schedule-time" type="time" value={time} onChange={event => setTime(event.target.value)} />
        </div>
        <button type="submit">Add event</button>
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
                    <button type="button" aria-label={'Remove ' + event.title} onClick={() => {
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
