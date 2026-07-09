import { Download, Plus } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { name: 'Mon', value: 4000 },
  { name: 'Tue', value: 3000 },
  { name: 'Wed', value: 5000 },
  { name: 'Thu', value: 2780 },
  { name: 'Fri', value: 1890 },
  { name: 'Sat', value: 6390 },
  { name: 'Sun', value: 3490 },
];

export function Dashboard() {
  return (
    <div className="p-8 max-w-[1000px] mx-auto space-y-8">
      
      {/* Header */}
      <div className="flex justify-between items-end pb-4 border-b border-gray-200 dark:border-gray-800">
        <div>
          <h1 className="text-[20px] font-semibold text-[#111] dark:text-white tracking-tight mb-1">Overview</h1>
          <p className="text-[13px] text-gray-500 dark:text-gray-400">Performance metrics for the current period.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1a1a1a] shadow-sm rounded-sm text-[13px] font-medium text-[#111] dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <Download className="w-3.5 h-3.5" />
            Export
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-[#111] dark:bg-white shadow-sm rounded-sm text-[13px] font-medium text-white dark:text-[#111] hover:bg-black dark:hover:bg-gray-200 transition-colors">
            <Plus className="w-3.5 h-3.5" />
            Add Lead
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-3 gap-4">
        <div className="border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1a1a1a] shadow-sm rounded-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[11px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Total Revenue</h3>
            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-1.5 py-0.5 rounded-sm">+12.5%</span>
          </div>
          <div className="text-[24px] font-medium text-[#111] dark:text-white tracking-tight">$128,450</div>
        </div>
        <div className="border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1a1a1a] shadow-sm rounded-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[11px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Active Leads</h3>
            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-1.5 py-0.5 rounded-sm">+3.2%</span>
          </div>
          <div className="text-[24px] font-medium text-[#111] dark:text-white tracking-tight">1,234</div>
        </div>
        <div className="border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1a1a1a] shadow-sm rounded-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[11px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Conversion Rate</h3>
            <span className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded-sm">-0.4%</span>
          </div>
          <div className="text-[24px] font-medium text-[#111] dark:text-white tracking-tight">2.4%</div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1a1a1a] shadow-sm rounded-sm p-5">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[13px] font-semibold text-[#111] dark:text-white">Revenue Trend</h3>
            <select className="text-[12px] font-medium text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-gray-800 rounded-sm px-2 py-1 bg-white dark:bg-[#1a1a1a] outline-none cursor-pointer">
              <option>This Week</option>
              <option>This Month</option>
            </select>
          </div>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#9CA3AF' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#9CA3AF' }} dx={-10} />
                <Tooltip 
                  contentStyle={{ borderRadius: '2px', border: '1px solid #E5E7EB', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)', padding: '8px 12px' }}
                  itemStyle={{ fontSize: '12px', fontWeight: 500 }}
                  labelStyle={{ fontSize: '11px', color: '#6B7280' }}
                />
                <Line type="monotone" dataKey="value" stroke="currentColor" className="text-[#111] dark:text-gray-400" strokeWidth={1.5} dot={false} activeDot={{ r: 4, strokeWidth: 0, fill: 'currentColor' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-span-1 border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1a1a1a] shadow-sm rounded-sm p-5 flex flex-col">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-[13px] font-semibold text-[#111] dark:text-white">Activity</h3>
            <button className="text-gray-400 dark:text-gray-500 hover:text-[#111] dark:hover:text-white">•••</button>
          </div>
          <div className="flex-1 space-y-5">
            {[
              { user: 'Alex Morgan', initials: 'AM', action: 'closed a deal', target: 'Acme Corp', time: '2m' },
              { user: 'Sarah Connor', initials: 'SC', action: 'added lead', target: 'Cyberdyne', time: '1h' },
              { user: 'John Doe', initials: 'JD', action: 'moved stage', target: 'Stark Ind', time: '3h' },
              { user: 'Ellen Ripley', initials: 'ER', action: 'emailed', target: 'Weyland', time: '5h' },
            ].map((act, i) => (
              <div key={i} className="flex gap-3">
                <div className="w-6 h-6 rounded-sm border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 flex items-center justify-center flex-shrink-0 text-[9px] font-semibold text-gray-500 dark:text-gray-400">
                  {act.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] text-gray-500 dark:text-gray-400 leading-snug">
                    <span className="font-medium text-[#111] dark:text-white">{act.user}</span> {act.action}
                    <br/>
                    <span className="font-medium text-gray-700 dark:text-gray-300">{act.target}</span>
                  </p>
                </div>
                <div className="text-[11px] text-gray-400 dark:text-gray-500">{act.time}</div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 pt-4 border-t border-gray-200 dark:border-gray-800 text-[12px] font-medium text-gray-500 dark:text-gray-400 hover:text-[#111] dark:hover:text-white transition-colors text-center">
            View Full Log
          </button>
        </div>
      </div>

    </div>
  );
}
