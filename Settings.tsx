import { Globe, User, Bell, Shield, Key, Mail, TerminalSquare } from 'lucide-react';
import { useDarkMode } from '../hooks/useDarkMode';

export function Settings({ isDark, setIsDark }: { isDark: boolean, setIsDark: (val: boolean) => void }) {

  return (
    <div className="flex-1 flex flex-col h-full bg-[#FBFBFC] dark:bg-[#0a0a0a] p-8 overflow-y-auto">
      <div className="max-w-[1000px] mx-auto w-full">
        <div className="mb-10">
          <h1 className="text-[20px] font-semibold text-[#111] dark:text-white tracking-tight mb-1">Settings</h1>
        </div>

        <div className="flex gap-12">
          <div className="w-56 flex-shrink-0">
            <nav className="space-y-1">
              {[
                { name: 'General', icon: Globe },
                { name: 'Account', icon: User },
                { name: 'Notifications', icon: Bell },
                { name: 'Security', icon: Shield },
                { name: 'API Keys', icon: Key },
              ].map((item, i) => (
                <button
                  key={item.name}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-[13px] transition-colors ${
                    i === 0 ? 'bg-black/5 dark:bg-white/10 text-[#111] dark:text-white font-medium' : 'text-gray-500 dark:text-gray-400 hover:text-[#111] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 font-medium'
                  }`}
                >
                  <item.icon className="w-4 h-4" strokeWidth={1.5} />
                  {item.name}
                </button>
              ))}
            </nav>
          </div>
          
          <div className="flex-1 max-w-[600px] space-y-8">
            {/* Workspace Preferences */}
            <div className="bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm">
              <div className="px-6 py-5 border-b border-gray-100 dark:border-gray-800">
                <h2 className="text-[14px] font-semibold text-[#111] dark:text-white">Workspace Preferences</h2>
                <p className="text-[13px] text-gray-500 dark:text-gray-400 mt-1">Manage your workspace appearance and behavior.</p>
              </div>
              <div className="px-6 py-2">
                <div className="flex items-center justify-between py-4 border-b border-gray-100 dark:border-gray-800">
                  <span className="text-[13px] font-medium text-[#111] dark:text-white">Dark Mode</span>
                  <button 
                    onClick={() => setIsDark(!isDark)}
                    className={`w-9 h-5 rounded-full relative transition-colors ${isDark ? 'bg-emerald-500' : 'bg-gray-200 dark:bg-gray-700'}`}>
                    <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${isDark ? 'translate-x-4.5 left-0' : 'left-0.5'}`}></span>
                  </button>
                </div>
                <div className="flex items-center justify-between py-4">
                  <span className="text-[13px] font-medium text-[#111] dark:text-white">Desktop Notifications</span>
                  <button className="w-9 h-5 bg-black dark:bg-emerald-500 rounded-full relative transition-colors">
                    <span className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm"></span>
                  </button>
                </div>
              </div>
            </div>

            {/* Integrations */}
            <div className="bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm">
              <div className="px-6 py-5 border-b border-gray-100 dark:border-gray-800">
                <h2 className="text-[14px] font-semibold text-[#111] dark:text-white">Integrations</h2>
                <p className="text-[13px] text-gray-500 dark:text-gray-400 mt-1">Connect third-party tools.</p>
              </div>
              <div className="p-6 space-y-3">
                
                <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-800 rounded-md">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-[#4A154B] rounded flex items-center justify-center text-white">
                      <TerminalSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[13px] font-medium text-[#111] dark:text-white">Slack</div>
                      <div className="text-[12px] text-gray-500 dark:text-gray-400">Messaging</div>
                    </div>
                  </div>
                  <button className="px-3 py-1.5 border border-gray-200 dark:border-gray-700 rounded text-[12px] font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    Connect
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-800 rounded-md">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[13px] font-medium text-[#111] dark:text-white">Gmail</div>
                      <div className="text-[12px] text-gray-500 dark:text-gray-400">Email Sync</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium text-emerald-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Connected
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
