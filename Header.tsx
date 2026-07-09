import { HelpCircle, Bell, Search } from 'lucide-react';
import type { Page } from './Sidebar';

export function Header({ currentPage }: { currentPage: Page }) {
  const pageTitles: Record<Page, string> = {
    dashboard: 'Dashboard',
    pipeline: 'Pipeline',
    lists: 'Lists',
    billing: 'Billing',
    settings: 'Settings',
  };

  return (
    <header className="h-[48px] border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-6 flex-shrink-0 bg-white dark:bg-[#111]">
      <div className="flex items-center gap-3">
        <span className="text-[13px] font-medium text-gray-400 dark:text-gray-500">Lumina</span>
        <span className="text-gray-300 dark:text-gray-700">/</span>
        <span className="text-[13px] font-medium text-[#111] dark:text-white capitalize">{pageTitles[currentPage]}</span>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="text-gray-400 dark:text-gray-500 hover:text-[#111] dark:hover:text-white transition-colors flex items-center gap-2">
          <Search className="w-4 h-4" strokeWidth={1.5} />
          <span className="text-[12px]">Search</span>
        </button>
        <div className="w-[1px] h-4 bg-gray-200 dark:bg-gray-800" />
        <button className="text-gray-400 dark:text-gray-500 hover:text-[#111] dark:hover:text-white transition-colors">
          <HelpCircle className="w-4 h-4" strokeWidth={1.5} />
        </button>
        <button className="text-gray-400 dark:text-gray-500 hover:text-[#111] dark:hover:text-white transition-colors relative">
          <Bell className="w-4 h-4" strokeWidth={1.5} />
          <span className="absolute top-0 right-0 w-1.5 h-1.5 bg-[#111] dark:bg-white rounded-none border border-white dark:border-[#111] translate-x-0.5 -translate-y-0.5"></span>
        </button>
      </div>
    </header>
  );
}
