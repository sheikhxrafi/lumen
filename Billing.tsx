import { Check, CreditCard, FileText } from 'lucide-react';

export function Billing() {
  return (
    <div className="flex-1 flex flex-col h-full bg-[#FBFBFC] dark:bg-[#0a0a0a] p-8 overflow-y-auto">
      <div className="max-w-[1000px] mx-auto w-full">
        <div className="mb-10">
          <h1 className="text-[20px] font-semibold text-[#111] dark:text-white tracking-tight mb-1">Billing & Plans</h1>
          <p className="text-[13px] text-gray-500 dark:text-gray-400">Manage your workspace subscription.</p>
        </div>

        <div className="flex gap-6 items-start">
          
          <div className="flex-1 bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="inline-block px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-[10px] font-bold rounded uppercase tracking-widest border border-gray-200 dark:border-gray-700 mb-4">CURRENT PLAN</span>
                <h2 className="text-[24px] font-semibold text-[#111] dark:text-white mb-1 tracking-tight">Pro Plan</h2>
                <p className="text-[13px] text-gray-500 dark:text-gray-400">Billed monthly</p>
              </div>
              <div className="text-right">
                <div className="text-[32px] font-bold text-[#111] dark:text-white tracking-tight">$29</div>
                <div className="text-[12px] font-medium text-gray-400 mt-1">per user / month</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-8">
              {[
                'Unlimited Leads', 'Advanced Analytics',
                '5 Team Members', 'Priority Support',
                'API Access', 'Custom Fields'
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#111] dark:text-white" strokeWidth={2.5} />
                  <span className="text-[13px] text-gray-600 dark:text-gray-400">{feature}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-3 pt-6 border-t border-gray-100 dark:border-gray-800">
              <button className="px-4 py-2 bg-[#111] dark:bg-white text-white dark:text-[#111] text-[13px] font-medium rounded-md shadow-sm hover:bg-black dark:hover:bg-gray-200 transition-colors">
                Upgrade Plan
              </button>
              <button className="px-4 py-2 border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1a1a1a] text-gray-700 dark:text-gray-300 text-[13px] font-medium rounded-md shadow-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                Cancel Subscription
              </button>
            </div>
          </div>

          <div className="w-[340px] flex-shrink-0 flex flex-col gap-6">
            
            {/* Payment Method */}
            <div className="bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm p-6">
              <h3 className="text-[14px] font-semibold text-[#111] dark:text-white mb-4">Payment Method</h3>
              <div className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-800 rounded-md mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-6 bg-[#111] dark:bg-gray-800 rounded flex items-center justify-center text-[10px] font-bold text-white tracking-widest italic">VISA</div>
                  <span className="text-[13px] font-medium text-[#111] dark:text-white">•••• 4242</span>
                </div>
                <button className="text-[12px] text-gray-500 dark:text-gray-400 hover:text-[#111] dark:hover:text-white font-medium">Edit</button>
              </div>
              <button className="w-full py-2.5 border border-dashed border-gray-300 dark:border-gray-700 rounded-md text-[13px] font-medium text-gray-600 dark:text-gray-400 flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-gray-400 dark:hover:border-gray-600 transition-colors">
                <CreditCard className="w-4 h-4" />
                Add Method
              </button>
            </div>

            {/* Invoices */}
            <div className="bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-lg shadow-sm p-6">
              <h3 className="text-[14px] font-semibold text-[#111] dark:text-white mb-4">Invoices</h3>
              <div className="space-y-4">
                {[
                  { date: 'Oct 1, 2023', amount: '$29.00' },
                  { date: 'Sep 1, 2023', amount: '$29.00' },
                  { date: 'Aug 1, 2023', amount: '$29.00' },
                ].map((invoice, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-gray-500 dark:text-gray-400">
                      <FileText className="w-4 h-4" />
                      <span className="text-[13px]">{invoice.date}</span>
                    </div>
                    <span className="text-[13px] font-medium text-[#111] dark:text-white">{invoice.amount}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
