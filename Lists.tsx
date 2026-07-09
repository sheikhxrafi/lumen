import { Filter, Grid, Plus } from 'lucide-react';

const leads = [
  { id: '1', initials: 'AS', name: 'Alice Smith', company: 'TechFlow', status: 'New', statusColor: 'bg-gray-400', value: '$12,000', tag: 'High Value', time: '2d' },
  { id: '2', initials: 'BJ', name: 'Bob Jones', company: 'BuildIt', status: 'New', statusColor: 'bg-gray-400', value: '$8,500', tag: 'Referral', time: '5h' },
  { id: '3', initials: 'CD', name: 'Charlie Day', company: 'Paddy Pub', status: 'Contacted', statusColor: 'bg-gray-600', value: '$3,000', time: '1d' },
  { id: '4', initials: 'DP', name: 'Diana Prince', company: 'Themyscira Inc', status: 'Qualified', statusColor: 'bg-gray-800', value: '$50,000', tag: 'Enterprise', time: '1w' },
  { id: '5', initials: 'EW', name: 'Evan Wright', company: 'NewsCo', status: 'Closed', statusColor: 'bg-[#111]', value: '$4,200', time: '3d' },
  { id: '6', initials: 'FR', name: 'Frank Reynolds', company: 'Wolf Cola', status: 'Negotiation', statusColor: 'bg-gray-600', value: '$1,500', tag: 'Risk', time: '2w' },
];

export function Lists() {
  return (
    <div className="flex-1 flex flex-col h-full bg-white dark:bg-[#0a0a0a] p-8">
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200 dark:border-gray-800">
        <h1 className="text-[20px] font-semibold text-[#111] dark:text-white tracking-tight">Leads</h1>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 dark:border-gray-800 shadow-sm rounded-sm text-[13px] font-medium text-[#111] dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <Filter className="w-3.5 h-3.5" />
            Filter
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 dark:border-gray-800 shadow-sm rounded-sm text-[13px] font-medium text-[#111] dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <Grid className="w-3.5 h-3.5" />
            View
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-[#111] dark:bg-white shadow-sm rounded-sm text-[13px] font-medium text-white dark:text-[#111] hover:bg-black dark:hover:bg-gray-200 transition-colors ml-2">
            <Plus className="w-3.5 h-3.5" />
            New
          </button>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1a1a1a] shadow-sm rounded-sm px-2.5 py-1.5 max-w-[300px]">
          <svg className="w-4 h-4 text-gray-400 dark:text-gray-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          <input type="text" placeholder="Search..." className="w-full bg-transparent border-none text-[13px] outline-none placeholder:text-gray-400 text-[#111] dark:text-white" />
        </div>
      </div>

      <div className="flex-1 overflow-auto border border-gray-200 dark:border-gray-800 rounded-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-800 bg-[#FBFBFC] dark:bg-[#111]">
              <th className="py-2.5 px-4 w-12"><input type="checkbox" className="rounded-sm border-gray-300 dark:border-gray-700 bg-transparent focus:ring-black dark:focus:ring-white" /></th>
              <th className="py-2.5 px-4 text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest flex items-center gap-1">Name <span className="text-gray-400 dark:text-gray-500">↓</span></th>
              <th className="py-2.5 px-4 text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Company</th>
              <th className="py-2.5 px-4 text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Status</th>
              <th className="py-2.5 px-4 text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Value</th>
              <th className="py-2.5 px-4 text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Tags</th>
              <th className="py-2.5 px-4 text-[11px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest text-right">Activity</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
                <td className="py-2.5 px-4">
                  <input type="checkbox" className="rounded-sm border-gray-300 dark:border-gray-700 bg-transparent opacity-0 group-hover:opacity-100 transition-opacity focus:ring-black dark:focus:ring-white" />
                </td>
                <td className="py-2.5 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-sm bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-[9px] font-semibold text-gray-700 dark:text-gray-300">
                      {lead.initials}
                    </div>
                    <span className="text-[13px] font-medium text-[#111] dark:text-white">{lead.name}</span>
                  </div>
                </td>
                <td className="py-2.5 px-4 text-[13px] text-gray-600 dark:text-gray-400">{lead.company}</td>
                <td className="py-2.5 px-4 text-[13px] text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-sm ${lead.statusColor}`}></span>
                  {lead.status}
                </td>
                <td className="py-2.5 px-4 text-[13px] font-medium text-[#111] dark:text-white">{lead.value}</td>
                <td className="py-2.5 px-4">
                  {lead.tag && (
                    <span className="px-1.5 py-0.5 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-sm text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">{lead.tag}</span>
                  )}
                </td>
                <td className="py-2.5 px-4 text-[12px] text-gray-400 dark:text-gray-500 text-right">{lead.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
