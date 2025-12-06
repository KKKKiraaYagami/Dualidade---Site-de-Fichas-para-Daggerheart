
import React from 'react';
import { RollResult } from '../types';
import { Trash2, Dices, Box, ChevronsUp, ChevronsDown, Sigma } from 'lucide-react';

interface HistoryProps {
  history: RollResult[];
  onClear: () => void;
}

const History: React.FC<HistoryProps> = ({ history, onClear }) => {
  if (history.length === 0) return null;

  const getLogicIcon = (logic?: string) => {
    switch (logic) {
      case 'keepHighest': return <ChevronsUp size={10} className="text-emerald-400" />;
      case 'keepLowest': return <ChevronsDown size={10} className="text-rose-400" />;
      default: return <Sigma size={10} className="text-slate-500" />;
    }
  };

  return (
    <div className="w-full max-w-sm bg-slate-800/50 rounded-xl border border-slate-700 overflow-hidden backdrop-blur-sm flex flex-col h-full shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 bg-slate-900/80 border-b border-slate-700 flex-shrink-0">
        <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
          <Dices size={12} />
          Histórico Recente
        </h3>
        <button 
          type="button"
          onClick={onClear}
          className="text-slate-500 hover:text-red-400 transition-colors p-1 rounded hover:bg-slate-800 relative z-10"
          title="Limpar"
        >
          <Trash2 size={12} />
        </button>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-transparent p-0">
        {history.map((roll) => (
          <div 
            key={roll.id} 
            className="flex items-center px-3 py-2 border-b border-slate-700/30 last:border-0 hover:bg-slate-800/30 transition-colors text-xs"
          >
            {/* Column 1: Type/Outcome (Fixed Width) */}
            <div className="w-20 shrink-0 flex flex-col justify-center">
              {roll.mode === 'duality' ? (
                <span className={`font-bold uppercase tracking-wide text-[9px] ${
                  roll.outcome === 'critical' ? 'text-crit-DEFAULT' :
                  roll.outcome === 'hope' ? 'text-hope-DEFAULT' : 'text-fear-DEFAULT'
                }`}>
                  {roll.outcome === 'critical' ? 'Crítico' : 
                   roll.outcome === 'hope' ? 'Esperança' : 'Medo'}
                </span>
              ) : (
                <div className="flex items-center gap-1">
                   <span className="font-bold uppercase tracking-wide text-[9px] text-slate-300 flex items-center gap-1">
                      <Box size={9} />
                      {roll.diceCount}d{roll.dieType}
                   </span>
                   {roll.rollLogic && roll.rollLogic !== 'sum' && (
                     <div title={roll.rollLogic === 'keepHighest' ? 'Maior' : 'Menor'}>
                        {getLogicIcon(roll.rollLogic)}
                     </div>
                   )}
                </div>
              )}
            </div>
            
            {/* Column 2: Details (Flexible) */}
            <div className="flex-1 flex items-center justify-end gap-2 px-2 text-right overflow-hidden">
              <div className="flex items-center justify-end w-full gap-1 text-slate-400 truncate">
                {roll.mode === 'duality' ? (
                  <>
                    <span className="text-hope-light font-bold">{roll.hopeValue}</span>
                    <span className="text-slate-600 text-[9px]">/</span>
                    <span className="text-fear-light font-bold">{roll.fearValue}</span>
                  </>
                ) : (
                  <span className="text-[10px] text-slate-400 truncate w-full text-right" title={roll.rolls?.join(', ')}>
                     {roll.rolls && roll.rolls.length > 5 
                        ? `[${roll.rolls.slice(0, 5).join(', ')}...]`
                        : `[${roll.rolls?.join(', ')}]`
                     }
                  </span>
                )}
                
                {roll.modifier !== 0 && (
                  <span className="text-slate-500 ml-1 text-[9px] font-mono">
                    {roll.modifier > 0 ? `+${roll.modifier}` : roll.modifier}
                  </span>
                )}
              </div>
            </div>

            {/* Column 3: Total (Fixed Width) */}
            <div className={`w-10 shrink-0 text-right font-bold text-sm ${
                 roll.mode === 'duality' && roll.outcome === 'critical' ? 'text-crit-light' : 'text-white'
            }`}>
              {roll.total}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default History;
