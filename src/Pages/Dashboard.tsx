import React from "react";
import { Link } from "react-router-dom";

const Dashboard: React.FC = () => {
  // Mock data for dashboard
  const recentNotes = [
    { id: '1', title: 'Computer Science Fundamentals', date: '2023-06-15' },
    { id: '2', title: 'Data Structures Notes', date: '2023-06-10' },
    { id: '3', title: 'Web Development Basics', date: '2023-06-05' },
  ];

  const upcomingEvents = [
    { id: '1', title: 'Final Exam - Mathematics', date: '2023-07-15', time: '10:00 AM' },
    { id: '2', title: 'Group Study - Physics', date: '2023-06-25', time: '2:00 PM' },
    { id: '3', title: 'Project Submission', date: '2023-07-01', time: '11:59 PM' },
  ];

  const todoItems = [
    { id: '1', title: 'Complete assignment', completed: false },
    { id: '2', title: 'Review lecture notes', completed: true },
    { id: '3', title: 'Prepare for presentation', completed: false },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-welcome">
        <h2>Welcome to StudyHub!</h2>
        <p>This preview uses sample notes, events, and tasks. It does not load your study data.</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Recent Notes</h3>
            <Link to="/notes" className="view-all">View All</Link>
          </div>
          <div className="card-content">
            {recentNotes.map(note => (
              <div key={note.id} className="list-item">
                <Link to={`/notes/${note.id}`} className="item-title">{note.title}</Link>
                <span className="item-date">{note.date}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-header">
            <h3>Upcoming Events</h3>
            <Link to="/schedule" className="view-all">View All</Link>
          </div>
          <div className="card-content">
            {upcomingEvents.map(event => (
              <div key={event.id} className="list-item">
                <div className="item-title">{event.title}</div>
                <div className="item-details">
                  <span className="item-date">{event.date}</span>
                  <span className="item-time">{event.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-header">
            <h3>Todo List</h3>
            <Link to="/todos" className="view-all">View All</Link>
          </div>
          <div className="card-content">
            {todoItems.map(item => (
              <div key={item.id} className="list-item todo-item">
                <span className={`item-title ${item.completed ? 'completed' : ''}`}>
                  {item.title}
                </span>
                <span className="todo-status">
                  {item.completed ? '✅' : '⬜'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-header">
            <h3>Quick Tools</h3>
          </div>
          <div className="card-content tools-grid">
            <Link to="/flashcards" className="tool-item">
              <span className="tool-icon">🧠</span>
              <span className="tool-name">Flashcards</span>
            </Link>
            <Link to="/timer" className="tool-item">
              <span className="tool-icon">⏱️</span>
              <span className="tool-name">Study Timer</span>
            </Link>
            <Link to="/ai-summarizer" className="tool-item">
              <span className="tool-icon">🤖</span>
              <span className="tool-name">AI Summarizer</span>
            </Link>
            <Link to="/formulas" className="tool-item">
              <span className="tool-icon">🔢</span>
              <span className="tool-name">Formula Reference</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
