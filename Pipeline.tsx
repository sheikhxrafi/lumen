import { Filter, Plus } from 'lucide-react';
import { useState } from 'react';

const initialStages = [
  { 
    id: 'new', name: 'NEW', count: 2, 
    cards: [
      { id: '1', company: 'TechFlow', contact: 'Alice Smith', value: '$12,000', tag: 'High Value', assignee: 'A' },
      { id: '2', company: 'BuildIt', contact: 'Bob Jones', value: '$8,500', tag: 'Referral', assignee: 'B' }
    ] 
  },
  { 
    id: 'contacted', name: 'CONTACTED', count: 1, 
    cards: [
      { id: '3', company: 'Paddy Pub', contact: 'Charlie Day', value: '$3,000', assignee: 'C' }
    ] 
  },
  { 
    id: 'qualified', name: 'QUALIFIED', count: 1, 
    cards: [
      { id: '4', company: 'Themyscira', contact: 'Diana Prince', value: '$50,000', tag: 'Enterprise', assignee: 'D' }
    ] 
  },
  { 
    id: 'negotiation', name: 'NEGOTIATION', count: 0, 
    cards: [] 
  },
];

export function Pipeline() {
  const [stages, setStages] = useState(initialStages);

  const handleDragStart = (e: React.DragEvent, cardId: string, sourceStageId: string) => {
    e.dataTransfer.setData('cardId', cardId);
    e.dataTransfer.setData('sourceStageId', sourceStageId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetStageId: string) => {
    e.preventDefault();
    const cardId = e.dataTransfer.getData('cardId');
    const sourceStageId = e.dataTransfer.getData('sourceStageId');
    
    if (!cardId || !sourceStageId || sourceStageId === targetStageId) return;

    setStages(prev => {
      const sourceStage = prev.find(s => s.id === sourceStageId);
      const targetStage = prev.find(s => s.id === targetStageId);
      if (!sourceStage || !targetStage) return prev;

      const card = sourceStage.cards.find(c => c.id === cardId);
      if (!card) return prev;

      return prev.map(stage => {
        if (stage.id === sourceStageId) {
          return { ...stage, cards: stage.cards.filter(c => c.id !== cardId), count: stage.count - 1 };
        }
        if (stage.id === targetStageId) {
          return { ...stage, cards: [...stage.cards, card], count: stage.count + 1 };
        }
        return stage;
      });
    });
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-white dark:bg-[#0a0a0a] p-8">
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <h1 className="text-[20px] font-semibold text-[#111] dark:text-white tracking-tight">Pipeline</h1>
          <div className="w-5 h-5 flex items-center justify-center rounded-sm border border-gray-200 dark:border-gray-800 text-gray-400 dark:text-gray-500">
             <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 dark:border-gray-800 shadow-sm bg-white dark:bg-[#1a1a1a] rounded-sm text-[13px] font-medium text-[#111] dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <Filter className="w-3.5 h-3.5" />
            Filter
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-[#111] dark:bg-white shadow-sm rounded-sm text-[13px] font-medium text-white dark:text-[#111] hover:bg-black dark:hover:bg-gray-200 transition-colors">
            <Plus className="w-3.5 h-3.5" />
            New Deal
          </button>
        </div>
      </div>

      <div className="flex-1 flex gap-6 overflow-x-auto">
        {stages.map((stage) => (
          <div 
            key={stage.id} 
            className="w-[280px] flex-shrink-0 flex flex-col"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, stage.id)}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[11px] font-semibold text-[#111] dark:text-white tracking-widest uppercase">{stage.name}</span>
              <span className="text-[11px] text-gray-400 dark:text-gray-500 font-medium">{stage.count}</span>
            </div>
            
            <div className="flex-1 flex flex-col gap-3 min-h-[100px] border-l border-gray-100 dark:border-gray-800 pl-4 -ml-4">
              {stage.cards.length === 0 ? (
                <div className="h-[100px] flex items-center justify-center text-[12px] text-gray-400 dark:text-gray-500 font-medium border border-dashed border-gray-200 dark:border-gray-800 rounded-sm">
                  Drop here
                </div>
              ) : (
                stage.cards.map(card => (
                  <div 
                    key={card.id} 
                    draggable
                    onDragStart={(e) => handleDragStart(e, card.id, stage.id)}
                    className="border border-gray-200 dark:border-gray-800 rounded-sm p-4 bg-white dark:bg-[#1a1a1a] shadow-sm hover:border-gray-300 dark:hover:border-gray-700 transition-colors cursor-grab active:cursor-grabbing"
                  >
                    <div className="text-[11px] font-medium text-gray-500 dark:text-gray-400 mb-1">{card.company}</div>
                    <div className="text-[13px] font-semibold text-[#111] dark:text-white leading-tight mb-1">{card.contact}</div>
                    <div className="text-[12px] font-medium text-gray-600 dark:text-gray-400 mb-4">{card.value}</div>
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800">
                      {card.tag ? (
                        <span className="px-1.5 py-0.5 border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 rounded-sm text-[10px] font-medium text-gray-500 dark:text-gray-400 tracking-wide uppercase">{card.tag}</span>
                      ) : <div></div>}
                      <div className="w-5 h-5 rounded-sm bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center text-[10px] font-semibold text-[#111] dark:text-white">
                        {card.assignee}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
