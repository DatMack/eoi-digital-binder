import Header from './Header';
import Sidebar from './Sidebar';
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  // Show sidebar only on Home route
  const showSidebar = location.pathname === '/';

  // If sidebar isn't shown on this route, ensure it's collapsed visually
  useEffect(() => {
    if (!showSidebar) setSidebarOpen(false);
  }, [showSidebar]);

  return (
    <div className="app-shell">
      <Header
        isSidebarOpen={sidebarOpen}
        onToggleSidebar={showSidebar ? () => setSidebarOpen(s => !s) : undefined}
        showSidebarToggle={showSidebar}
      />
      <div
        className={
          'app-body' +
          (showSidebar ? (sidebarOpen ? '' : ' sidebar-collapsed') : ' no-sidebar')
        }
      >
        {showSidebar && <Sidebar />}
        <main className="app-main" role="main" aria-live="polite">
          {children}
        </main>
      </div>
    </div>
  );
}