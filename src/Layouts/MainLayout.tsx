import React, { useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../Styles/globals.css';

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const location = useLocation();
  const currentPath = location.pathname;
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pageHeading = useRef<HTMLHeadingElement>(null);

  function moveFromMenu(event: React.MouseEvent<HTMLAnchorElement>) {
    if (!menuOpen || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    setMenuOpen(false);
    pageHeading.current?.focus();
  }

  const navigation = [
    { name: "Dashboard", path: "/dashboard", icon: "📊" },
    { name: "Notes", path: "/notes", icon: "📝" },
    { name: "Flashcards", path: "/flashcards", icon: "🧠" },
    { name: "Study Timer", path: "/timer", icon: "⏱️" },
    { name: "Schedule", path: "/schedule", icon: "📅" },
    { name: "Todo Lists", path: "/todos", icon: "✅" },
  ];

  const tools = [
    { name: "Resume Maker", path: "/resume", icon: "👤" },
    { name: "Document Converter", path: "/document-converter", icon: "📄" },
    { name: "Text summary", path: "/ai-summarizer", icon: "🤖" },
    { name: "Research Papers", path: "/research", icon: "📚" },
    { name: "Code Compiler", path: "/code-compiler", icon: "💻" },
    { name: "Formula Reference", path: "/formulas", icon: "🔢" },
    { name: "Practice Questions", path: "/question-bank", icon: "❓" },
    { name: "Template Library", path: "/templates", icon: "📄" },
    { name: "Portfolio Builder", path: "/portfolio", icon: "🎨" },
    { name: "Scholarships", path: "/scholarships", icon: "🎓" },
    { name: "SBTET Portal", path: "/sbtet-portal", icon: "🏫" },
  ];

  return (
    <div className="app-container">
      <aside className="sidebar" onKeyDown={event => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}>
        <div className="sidebar-header">
          <p className="app-title">StudyHub</p>
          <button type="button" className="sidebar-toggle" ref={menuButton}
            aria-controls="studyhub-navigation" aria-expanded={menuOpen}
            onClick={() => setMenuOpen(open => !open)}>Menu</button>
        </div>
        
        <div id="studyhub-navigation" className="sidebar-sections" data-open={menuOpen}>
          <div className="sidebar-section">
            <h2 className="sidebar-section-title">Main</h2>
            <nav className="sidebar-nav" aria-label="Main navigation">
              {navigation.map((item) => (
                <Link 
                  key={item.path} 
                  to={item.path}
                  onClick={moveFromMenu}
                  aria-current={currentPath === item.path ? 'page' : undefined}
                  className={`sidebar-link ${currentPath === item.path ? 'active' : ''}`}
                >
                  <span className="sidebar-icon" aria-hidden="true">{item.icon}</span>
                  <span className="sidebar-text">{item.name}</span>
                </Link>
              ))}
            </nav>
          </div>
        
          <div className="sidebar-section">
            <h2 className="sidebar-section-title">Tools</h2>
            <nav className="sidebar-nav" aria-label="Study tools">
              {tools.map((item) => (
                <Link 
                  key={item.path} 
                  to={item.path}
                  onClick={moveFromMenu}
                  aria-current={currentPath === item.path ? 'page' : undefined}
                  className={`sidebar-link ${currentPath === item.path ? 'active' : ''}`}
                >
                  <span className="sidebar-icon" aria-hidden="true">{item.icon}</span>
                  <span className="sidebar-text">{item.name}</span>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </aside>

      <div className="main-content">
        <header className="content-header">
          <h1 className="page-title" tabIndex={-1} ref={pageHeading}>
            {navigation.find(item => item.path === currentPath)?.name || 
             tools.find(item => item.path === currentPath)?.name || 
             "StudyHub"}
          </h1>
          <div className="user-profile">
            <span className="user-name">User</span>
            <div className="avatar">👤</div>
          </div>
        </header>
        
        <main className="content-body">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
