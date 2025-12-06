
import React, { useRef, useEffect, useState } from 'react';
import { CharacterData, InventoryItem, InventoryItemType } from '../types';
import { Plus, Trash2, Bold, Italic, Sword, Shield, Briefcase, ChevronDown, Crosshair, X, Tag } from 'lucide-react';

interface InventoryTabProps {
  data: CharacterData;
  onChange: (newData: CharacterData) => void;
}

const ATTRIBUTES = [
  'Agilidade',
  'Força',
  'Acuidade',
  'Instinto',
  'Presença',
  'Conhecimento'
];

const ITEM_TYPES: { value: InventoryItemType; label: string; icon: React.ElementType }[] = [
    { value: 'weapon_main', label: 'Arma Principal', icon: Sword },
    { value: 'weapon_sec', label: 'Arma Secundária', icon: Crosshair },
    { value: 'armor', label: 'Armadura', icon: Shield },
    { value: 'general', label: 'Item Geral', icon: Briefcase },
];

const getTypeIcon = (type: InventoryItemType) => {
    switch(type) {
        case 'weapon_main': return <Sword size={14} className="text-rose-400"/>;
        case 'weapon_sec': return <Crosshair size={14} className="text-orange-400"/>;
        case 'armor': return <Shield size={14} className="text-cyan-400"/>;
        default: return <Briefcase size={14} className="text-slate-400"/>;
    }
}

// Item Card Component
const ItemCard: React.FC<{
  item: InventoryItem;
  onUpdate: (id: string, field: keyof InventoryItem, value: string) => void;
  onDelete: (id: string) => void;
}> = ({ item, onUpdate, onDelete }) => {
  const descriptionRef = useRef<HTMLDivElement>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (descriptionRef.current && descriptionRef.current.innerHTML !== item.description) {
      descriptionRef.current.innerHTML = item.description;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFormat = (command: string) => {
    const selection = window.getSelection();
    if (!selection?.anchorNode || !descriptionRef.current?.contains(selection.anchorNode)) {
        descriptionRef.current?.focus();
    }
    document.execCommand(command, false);
    if (descriptionRef.current) {
        onUpdate(item.id, 'description', descriptionRef.current.innerHTML);
    }
  };

  const currentTypeLabel = ITEM_TYPES.find(t => t.value === item.type)?.label || 'Item';

  return (
    <div className="bg-slate-900/60 rounded-xl border border-slate-700/50 p-3 flex flex-col gap-3 shadow-sm group animate-[fadeIn_0.3s_ease-out]">
      {/* Header: Name */}
      <div className="flex items-center gap-2">
        <input
          type="text"
          placeholder={item.type === 'general' ? "Nome do Item" : item.type === 'armor' ? "Nome da Armadura" : "Nome da Arma"}
          value={item.name}
          onChange={(e) => onUpdate(item.id, 'name', e.target.value)}
          className="flex-1 bg-transparent text-lg font-bold text-white placeholder-slate-600 focus:outline-none focus:placeholder-slate-700 border-b border-transparent focus:border-slate-600 transition-colors min-w-0 py-1"
        />
        
        {/* Two-step Delete System */}
        <div className="flex items-center shrink-0 h-8">
            {isDeleting ? (
                <div className="flex items-center gap-1 animate-[fadeIn_0.2s_ease-out]">
                    <button 
                        onClick={() => onDelete(item.id)}
                        className="bg-red-500/80 hover:bg-red-600 text-white text-[10px] font-bold uppercase px-2 py-1 rounded flex items-center gap-1 transition-colors"
                    >
                        <Trash2 size={12} /> Confirmar
                    </button>
                    <button 
                        onClick={() => setIsDeleting(false)}
                        className="bg-slate-700 hover:bg-slate-600 text-slate-300 p-1 rounded transition-colors"
                        title="Cancelar"
                    >
                        <X size={14} />
                    </button>
                </div>
            ) : (
                <button 
                    onClick={() => setIsDeleting(true)}
                    className="p-1.5 text-slate-600 hover:text-red-400 hover:bg-slate-800 rounded transition-colors"
                    title="Excluir Item"
                >
                    <Trash2 size={16} />
                </button>
            )}
        </div>
      </div>

      {/* Specific Fields based on Type */}
      {(item.type === 'weapon_main' || item.type === 'weapon_sec') && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 bg-slate-800/30 p-2 rounded-lg border border-slate-700/30">
             <div className="flex flex-col">
                <label className="text-[9px] uppercase font-bold text-slate-500 mb-0.5">Dano</label>
                <input 
                   type="text"
                   placeholder="ex: 1d8+2"
                   value={item.damage || ''}
                   onChange={(e) => onUpdate(item.id, 'damage', e.target.value)}
                   className="bg-slate-900/50 rounded px-2 py-1 text-xs font-bold text-rose-300 border border-slate-700/50 focus:outline-none focus:border-rose-500/50"
                />
             </div>
             <div className="flex flex-col relative">
                <label className="text-[9px] uppercase font-bold text-slate-500 mb-0.5">Atributo</label>
                <div className="relative">
                    <select
                        value={item.attribute || ''}
                        onChange={(e) => onUpdate(item.id, 'attribute', e.target.value)}
                        className="w-full appearance-none bg-slate-900/50 rounded px-2 py-1 text-xs text-slate-300 border border-slate-700/50 focus:outline-none focus:border-indigo-500/50"
                    >
                        <option value="">-</option>
                        {ATTRIBUTES.map(attr => <option key={attr} value={attr}>{attr}</option>)}
                    </select>
                    <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"/>
                </div>
             </div>
             <div className="flex flex-col col-span-2 md:col-span-1">
                <label className="text-[9px] uppercase font-bold text-slate-500 mb-0.5">Habilidade/Tipo</label>
                <input 
                   type="text"
                   placeholder="ex: Mágica"
                   value={item.ability || ''}
                   onChange={(e) => onUpdate(item.id, 'ability', e.target.value)}
                   className="bg-slate-900/50 rounded px-2 py-1 text-xs text-slate-300 border border-slate-700/50 focus:outline-none focus:border-slate-500/50"
                />
             </div>
          </div>
      )}

      {item.type === 'armor' && (
          <div className="grid grid-cols-3 gap-2 bg-slate-800/30 p-2 rounded-lg border border-slate-700/30">
             <div className="flex flex-col">
                <label className="text-[9px] uppercase font-bold text-slate-500 mb-0.5">Evasão</label>
                <input 
                   type="text"
                   placeholder="+0"
                   value={item.evasion || ''}
                   onChange={(e) => onUpdate(item.id, 'evasion', e.target.value)}
                   className="bg-slate-900/50 rounded px-2 py-1 text-xs font-bold text-cyan-300 border border-slate-700/50 focus:outline-none focus:border-cyan-500/50"
                />
             </div>
             <div className="flex flex-col">
                <label className="text-[9px] uppercase font-bold text-slate-500 mb-0.5">Limiar</label>
                <input 
                   type="text"
                   placeholder="+0"
                   value={item.threshold || ''}
                   onChange={(e) => onUpdate(item.id, 'threshold', e.target.value)}
                   className="bg-slate-900/50 rounded px-2 py-1 text-xs font-bold text-amber-300 border border-slate-700/50 focus:outline-none focus:border-amber-500/50"
                />
             </div>
             <div className="flex flex-col">
                <label className="text-[9px] uppercase font-bold text-slate-500 mb-0.5">Carac. Esp.</label>
                <input 
                   type="text"
                   value={item.special || ''}
                   onChange={(e) => onUpdate(item.id, 'special', e.target.value)}
                   className="bg-slate-900/50 rounded px-2 py-1 text-xs text-slate-300 border border-slate-700/50 focus:outline-none focus:border-slate-500/50"
                />
             </div>
          </div>
      )}

      {/* Description */}
      <div className="flex flex-col bg-slate-800/30 rounded-lg border border-slate-700/50 overflow-hidden">
        <div className="flex items-center gap-1 bg-slate-900/40 px-2 py-1 border-b border-slate-700/30">
            <button 
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => handleFormat('bold')}
                className="p-1 hover:bg-slate-700 rounded text-slate-400 hover:text-white transition-colors"
            >
                <Bold size={12} />
            </button>
            <button 
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => handleFormat('italic')}
                className="p-1 hover:bg-slate-700 rounded text-slate-400 hover:text-white transition-colors"
            >
                <Italic size={12} />
            </button>
        </div>
        
        <div
            ref={descriptionRef}
            contentEditable
            onInput={(e) => onUpdate(item.id, 'description', e.currentTarget.innerHTML)}
            className="w-full min-h-[60px] p-2 text-sm text-slate-300 focus:outline-none focus:bg-slate-800/50 transition-colors empty:before:content-['Descrição...'] empty:before:text-slate-600 empty:before:italic [&_b]:text-amber-300 [&_b]:font-black [&_strong]:text-amber-300 [&_strong]:font-black"
        />
      </div>

      {/* Type Selector - Bottom Footer */}
      <div className="relative group/type mt-auto pt-1">
          <div className="w-full flex items-center justify-between bg-slate-950/80 hover:bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 cursor-pointer transition-colors shadow-inner">
             <div className="flex items-center gap-2">
                 <div className="bg-slate-800 p-1 rounded-md border border-slate-700">
                    {getTypeIcon(item.type)}
                 </div>
                 <div className="flex flex-col">
                    <span className="text-[8px] uppercase font-bold text-slate-500 leading-none mb-0.5">Tipo de Item</span>
                    <span className="text-xs font-bold text-white uppercase tracking-wider">{currentTypeLabel}</span>
                 </div>
             </div>
             <ChevronDown size={14} className="text-slate-500" />
          </div>
          <select
                value={item.type}
                onChange={(e) => onUpdate(item.id, 'type', e.target.value as InventoryItemType)}
                className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
            >
                {ITEM_TYPES.map(t => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                ))}
            </select>
      </div>

    </div>
  );
};

const InventoryTab: React.FC<InventoryTabProps> = ({ data, onChange }) => {
  
  const addItem = () => {
    const newItem: InventoryItem = {
      id: crypto.randomUUID(),
      type: 'general',
      name: '',
      description: '',
      damage: '',
      attribute: '',
      ability: '',
      evasion: '',
      threshold: '',
      special: ''
    };
    onChange({
      ...data,
      inventory: [...(data.inventory || []), newItem]
    });
  };

  const updateItem = (id: string, field: keyof InventoryItem, value: string) => {
    const updatedInv = (data.inventory || []).map(item => 
      item.id === id ? { ...item, [field]: value } : item
    );
    onChange({ ...data, inventory: updatedInv });
  };

  const deleteItem = (id: string) => {
    const updatedInv = (data.inventory || []).filter(item => item.id !== id);
    onChange({ ...data, inventory: updatedInv });
  };

  const inventory = data.inventory || [];

  return (
    <div className="w-full flex flex-col gap-3 h-full overflow-y-auto scrollbar-thin px-1 pb-20 relative">
      
      {inventory.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-slate-600 gap-2 opacity-60">
           <Briefcase size={48} strokeWidth={1} />
           <p className="text-sm font-serif">Inventário vazio.</p>
        </div>
      )}

      {inventory.map(item => (
        <ItemCard 
            key={item.id} 
            item={item} 
            onUpdate={updateItem} 
            onDelete={deleteItem} 
        />
      ))}

      <button
        type="button"
        onClick={addItem}
        className="w-full py-3 rounded-xl border border-dashed border-slate-700 text-slate-500 hover:text-emerald-400 hover:border-emerald-500/50 hover:bg-slate-800/50 transition-all flex items-center justify-center gap-2 group mt-2"
      >
        <Plus size={20} className="group-hover:scale-110 transition-transform" />
        <span className="text-sm font-bold uppercase tracking-wider">Adicionar Item</span>
      </button>

    </div>
  );
};

export default InventoryTab;
