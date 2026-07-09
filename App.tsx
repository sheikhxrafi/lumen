import { useState } from 'react';
import { Sidebar, type Page } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './pages/Dashboard';
import { Pipeline } from './pages/Pipeline';
import { Lists } from './pages/Lists';
import { Billing } from './pages/Billing';
import { Settings } from './pages/Settings';
import { useDarkMode } from './hooks/useDarkMode';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [isDark, setIsDark] = useDarkMode();

  return (
    <div className="flex h-screen bg-white dark:bg-[#0a0a0a] font-sans antialiased text-[#111] dark:text-gray-100 selection:bg-gray-200 dark:selection:bg-gray-800 selection:text-black dark:selection:text-white">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      
      <main className="flex-1 ml-[220px] flex flex-col h-screen overflow-hidden bg-white dark:bg-[#0a0a0a]">
        <Header currentPage={currentPage} />
        <div className="flex-1 overflow-y-auto">
          {currentPage === 'dashboard' && <Dashboard />}
          {currentPage === 'pipeline' && <Pipeline />}
          {currentPage === 'lists' && <Lists />}
          {currentPage === 'billing' && <Billing />}
          {currentPage === 'settings' && <Settings isDark={isDark} setIsDark={setIsDark} />}
        </div>
      </main>
    </div>
  );
}
