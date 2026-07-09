import { LayoutDashboard, Kanban, Users, CreditCard, Settings, Search, Command } from 'lucide-react';
import { cn } from '../utils/cn';

export type Page = 'dashboard' | 'pipeline' | 'lists' | 'billing' | 'settings';

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'pipeline', label: 'Pipeline', icon: Kanban },
    { id: 'lists', label: 'Lists', icon: Users },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'settings', label: 'Settings', icon: Settings },
  ] as const;

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[220px] bg-[#FBFBFC] dark:bg-[#111] border-r border-gray-200 dark:border-gray-800 flex flex-col z-20">
      <div className="flex items-center gap-3 px-4 h-[48px] flex-shrink-0">
        <div className="w-6 h-6 bg-[#111] dark:bg-white rounded-md flex items-center justify-center shadow-sm">
          <svg width="12" height="12" viewBox="0 0 24 24" className="fill-white dark:fill-[#111]" xmlns="http://www.w3.org/2000/svg">
            <path d="M21 16V8C20.9996 7.64927 20.9071 7.30671 20.7315 7.00491C20.556 6.70311 20.3033 6.45223 20 6.276L13 2.276C12.697 2.10041 12.3533 2.00781 12 2.00781C11.6467 2.00781 11.303 2.10041 11 2.276L4 6.276C3.69666 6.45223 3.44404 6.70311 3.26848 7.00491C3.09292 7.30671 3.00036 7.64927 3 8V16C3.00036 16.3507 3.09292 16.6933 3.26848 16.9951C3.44404 17.2969 3.69666 17.5478 4 17.724L11 21.724C11.303 21.8996 11.6467 21.9922 12 21.9922C12.3533 21.9922 12.697 21.8996 13 21.724L20 17.724C20.3033 17.5478 20.556 17.2969 20.7315 16.9951C20.9071 16.6933 20.9996 16.3507 21 16Z" />
          </svg>
        </div>
        <span className="font-medium text-[13px] text-[#111] dark:text-white tracking-tight">Lumina</span>
      </div>

      <div className="px-3 py-3">
        <div className="flex items-center justify-between px-2 py-1.5 border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1a1a1a] shadow-sm rounded-sm text-gray-400 dark:text-gray-500 text-[12px] cursor-pointer hover:border-gray-300 dark:hover:border-gray-700 transition-colors">
          <div className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Search...</span>
          </div>
          <div className="flex items-center gap-0.5 text-gray-400 dark:text-gray-500">
            <Command className="w-3 h-3" />
            <span className="text-[10px] font-medium leading-none">K</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cn(
                "w-full flex items-center gap-2.5 px-2 py-1.5 rounded-sm text-[13px] transition-colors",
                isActive 
                  ? "bg-gray-200/50 dark:bg-gray-800 text-[#111] dark:text-white font-medium" 
                  : "text-gray-500 dark:text-gray-400 hover:text-[#111] dark:hover:text-white hover:bg-gray-200/30 dark:hover:bg-gray-800/50 font-medium"
              )}
            >
              <Icon className={cn("w-4 h-4", isActive ? "text-[#111] dark:text-white" : "text-gray-400 dark:text-gray-500")} strokeWidth={isActive ? 2 : 1.5} />
              {item.label}
            </button>
          );
        })}
      </nav>
      
      <div className="p-3 border-t border-gray-200/60 dark:border-gray-800 mt-auto">
        <div className="flex items-center gap-3 px-2 py-1.5">
          <div className="w-6 h-6 rounded-sm bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-[10px] font-medium text-gray-600 dark:text-gray-400">
            SC
          </div>
          <div className="flex flex-col text-left">
            <span className="text-[12px] font-medium text-[#111] dark:text-white leading-none">Sarah Connor</span>
            <span className="text-[11px] text-gray-500 dark:text-gray-400 mt-1 leading-none">sarah@example.com</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
