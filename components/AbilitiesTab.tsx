
import React, { useRef, useEffect, useState } from 'react';
import { CharacterData, Ability, Experience } from '../types';
import { Plus, Trash2, Bold, Italic, Sparkles, Book, Coins, Scroll, Tag, ChevronDown, Hand, X, Check, Star } from 'lucide-react';

interface AbilitiesTabProps {
  data: CharacterData;
  onChange: (newData: CharacterData) => void;
}

const DOMAINS = [
  'Nenhum',
  'Falange',
  'Sabedoria',
  'Graça',
  'Meia-Noite',
  'Códice',
  'Lâmina',
  'Arcano',
  'Esplendor',
  'Valor'
];

const ORIGINS = [
  'Nenhum',
  'Classe',
  'Comunidade',
  'Herança',
  'Esperança'
];

const TYPES = [
  'Nenhum',
  'Feitiço',
  'Grimório',
  'Talento'
];

const CASTING_FOCUS_OPTIONS = [
    'Nenhum',
    'Agilidade',
    'Força',
    'Acuidade',
    'Instinto',
    'Presença',
    'Conhecimento'
];

// Reusable Select Component
interface SelectFieldProps {
  label: string;
  value: string;
  options: string[];
  icon: React.ElementType;
  iconColor: string;
  onChange: (value: string) => void;
}

const SelectField: React.FC<SelectFieldProps> = ({ label, value, options, icon: Icon, iconColor, onChange }) => {
  return (
    <div className="relative bg-slate-800/50 rounded-lg border border-slate-700/50 flex items-center hover:bg-slate-800 transition-colors group h-full">
      {/* Visual Layer */}
      <div className="flex items-center gap-2 px-2 py-1.5 w-full pointer-events-none">
        <Icon size={14} className={`${iconColor} shrink-0`} />
        <div className="flex-1 flex flex-col justify-center min-w-0">
          <label className="text-[8px] text-slate-500 font-bold uppercase block leading-none mb-0.5">{label}</label>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-200 truncate block h-4">
            {value || 'Nenhum'}
          </span>
        </div>
        <ChevronDown size={14} className="text-slate-600 group-hover:text-slate-400 shrink-0" />
      </div>

      {/* Interactive Layer */}
      <select
        value={value || 'Nenhum'}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10 appearance-none"
      >
        {options.map(opt => (
          <option key={opt} value={opt} className="bg-slate-900 text-slate-200">
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
};

// Experience Row Component
const ExperienceRow: React.FC<{
  experience: Experience;
  onUpdate: (id: string, field: keyof Experience, value: string) => void;
  onDelete: (id: string) => void;
}> = ({ experience, onUpdate, onDelete }) => {
  const [isDeleting, setIsDeleting] = useState(false);

  return (
    <div className="bg-slate-900/60 rounded-lg border border-slate-700/50 p-2 flex items-center gap-2 shadow-sm group animate-[fadeIn_0.3s_ease-out]">
        <div className="bg-slate-800 p-1.5 rounded text-amber-400 shrink-0">
            <Star size={14} className="fill-current" />
        </div>
        
        <input 
            type="text"
            placeholder="Nome da Experiência"
            value={experience.name}
            onChange={(e) => onUpdate(experience.id, 'name', e.target.value)}
            className="flex-1 bg-transparent text-sm font-medium text-white placeholder-slate-600 focus:outline-none min-w-0"
        />

        <div className="h-6 w-px bg-slate-700 mx-1"></div>

        <input 
            type="text"
            placeholder="+0"
            value={experience.value}
            onChange={(e) => onUpdate(experience.id, 'value', e.target.value)}
            className="w-12 bg-slate-950/40 rounded px-1 py-1 text-center text-sm font-bold text-amber-300 border border-slate-700 focus:outline-none focus:border-amber-500/50"
        />

         {/* Two-step Delete System */}
        <div className="flex items-center shrink-0 h-8 ml-1">
            {isDeleting ? (
                <div className="flex items-center gap-1 animate-[fadeIn_0.2s_ease-out]">
                    <button 
                        onClick={() => onDelete(experience.id)}
                        className="bg-red-500/80 hover:bg-red-600 text-white p-1.5 rounded transition-colors"
                        title="Confirmar Exclusão"
                    >
                        <Check size={14} />
                    </button>
                    <button 
                        onClick={() => setIsDeleting(false)}
                        className="bg-slate-700 hover:bg-slate-600 text-slate-300 p-1.5 rounded transition-colors"
                        title="Cancelar"
                    >
                        <X size={14} />
                    </button>
                </div>
            ) : (
                <button 
                    onClick={() => setIsDeleting(true)}
                    className="p-1.5 text-slate-600 hover:text-red-400 hover:bg-slate-800 rounded transition-colors"
                    title="Excluir"
                >
                    <Trash2 size={14} />
                </button>
            )}
        </div>
    </div>
  );
};


// Sub-component to handle individual ability logic
const AbilityCard: React.FC<{
  ability: Ability;
  onUpdate: (id: string, field: keyof Ability, value: string) => void;
  onDelete: (id: string) => void;
}> = ({ ability, onUpdate, onDelete }) => {
  const descriptionRef = useRef<HTMLDivElement>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Sync content only on mount
  useEffect(() => {
    if (descriptionRef.current && descriptionRef.current.innerHTML !== ability.description) {
      descriptionRef.current.innerHTML = ability.description;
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
        onUpdate(ability.id, 'description', descriptionRef.current.innerHTML);
    }
  };

  return (
    <div className="bg-slate-900/60 rounded-xl border border-slate-700/50 p-3 flex flex-col gap-3 shadow-sm group animate-[fadeIn_0.3s_ease-out]">
      {/* Header: Name and Delete */}
      <div className="flex items-start gap-2 relative">
        <input
          type="text"
          placeholder="Nome da Habilidade"
          value={ability.name}
          onChange={(e) => onUpdate(ability.id, 'name', e.target.value)}
          className="flex-1 bg-transparent text-lg font-bold text-white placeholder-slate-600 focus:outline-none focus:placeholder-slate-700 border-b border-transparent focus:border-slate-600 transition-colors min-w-0"
        />
        
        {/* Two-step Delete System - Absolutely Robust against Focus issues */}
        <div className="flex items-center shrink-0 h-8">
            {isDeleting ? (
                <div className="flex items-center gap-1 animate-[fadeIn_0.2s_ease-out]">
                    <button 
                        onClick={() => onDelete(ability.id)}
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
                    title="Excluir Habilidade"
                >
                    <Trash2 size={16} />
                </button>
            )}
        </div>
      </div>

      {/* Grid for Metadata */}
      <div className="grid grid-cols-2 gap-2">
        <SelectField 
          label="Domínio"
          value={ability.domain}
          options={DOMAINS}
          icon={Book}
          iconColor="text-indigo-400"
          onChange={(val) => onUpdate(ability.id, 'domain', val)}
        />
        <SelectField 
          label="Tipo"
          value={ability.type}
          options={TYPES}
          icon={Scroll}
          iconColor="text-emerald-400"
          onChange={(val) => onUpdate(ability.id, 'type', val)}
        />
        <SelectField 
          label="Origem"
          value={ability.origin}
          options={ORIGINS}
          icon={Tag}
          iconColor="text-fuchsia-400"
          onChange={(val) => onUpdate(ability.id, 'origin', val)}
        />
        <SelectField 
            label="Foco Conj."
            value={ability.castingFocus}
            options={CASTING_FOCUS_OPTIONS}
            icon={Hand}
            iconColor="text-cyan-400"
            onChange={(val) => onUpdate(ability.id, 'castingFocus', val)}
        />

        <div className="bg-slate-800/50 rounded-lg px-2 py-1.5 border border-slate-700/50 flex items-center gap-2 h-full col-span-2 md:col-span-2">
           <Coins size={14} className="text-amber-400 shrink-0" />
           <div className="flex-1 flex flex-col justify-center">
             <label className="text-[8px] text-slate-500 font-bold uppercase block leading-none mb-0.5">Custo de Troca</label>
             <input
               type="text"
               placeholder="-"
               value={ability.cost}
               onChange={(e) => onUpdate(ability.id, 'cost', e.target.value)}
               className="w-full bg-transparent text-xs font-bold uppercase tracking-wider text-amber-200 placeholder-slate-600 focus:outline-none h-4"
             />
           </div>
        </div>

      </div>

      {/* Description Area */}
      <div className="flex flex-col bg-slate-800/30 rounded-lg border border-slate-700/50 overflow-hidden mt-1">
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
            onInput={(e) => onUpdate(ability.id, 'description', e.currentTarget.innerHTML)}
            className="w-full min-h-[80px] p-2 text-sm text-slate-300 focus:outline-none focus:bg-slate-800/50 transition-colors empty:before:content-['Descrição_da_habilidade...'] empty:before:text-slate-600 empty:before:italic [&_b]:text-amber-300 [&_b]:font-black [&_strong]:text-amber-300 [&_strong]:font-black"
        />
      </div>
    </div>
  );
};

const AbilitiesTab: React.FC<AbilitiesTabProps> = ({ data, onChange }) => {
  
  // Experience Logic
  const addExperience = () => {
      const newExp: Experience = {
          id: crypto.randomUUID(),
          name: '',
          value: ''
      };
      onChange({
          ...data,
          experiences: [...(data.experiences || []), newExp]
      });
  };

  const updateExperience = (id: string, field: keyof Experience, value: string) => {
    const updated = (data.experiences || []).map(exp => 
        exp.id === id ? { ...exp, [field]: value } : exp
    );
    onChange({ ...data, experiences: updated });
  };

  const deleteExperience = (id: string) => {
    const updated = (data.experiences || []).filter(exp => exp.id !== id);
    onChange({ ...data, experiences: updated });
  };

  // Ability Logic
  const addAbility = () => {
    const newAbility: Ability = {
      id: crypto.randomUUID(),
      name: '',
      domain: 'Nenhum',
      type: 'Nenhum',
      origin: 'Nenhum',
      cost: '',
      castingFocus: 'Nenhum',
      description: ''
    };
    onChange({
      ...data,
      abilities: [...(data.abilities || []), newAbility]
    });
  };

  const updateAbility = (id: string, field: keyof Ability, value: string) => {
    const updatedAbilities = (data.abilities || []).map(ab => 
      ab.id === id ? { ...ab, [field]: value } : ab
    );
    onChange({ ...data, abilities: updatedAbilities });
  };

  const deleteAbility = (id: string) => {
    // No window.confirm here. Logic moved to button state in AbilityCard
    const updatedAbilities = (data.abilities || []).filter(ab => ab.id !== id);
    onChange({ ...data, abilities: updatedAbilities });
  };

  const abilities = data.abilities || [];
  const experiences = data.experiences || [];

  return (
    <div className="w-full flex flex-col h-full overflow-y-auto scrollbar-thin px-1 pb-20 relative">
      
      {/* SECTION: EXPERIENCES */}
      <div className="flex flex-col gap-2 mb-2">
         <div className="flex items-center justify-between px-1">
             <h3 className="text-xs font-bold uppercase tracking-widest text-amber-400 flex items-center gap-2">
                 <Star size={12} /> Experiências
             </h3>
             <button onClick={addExperience} className="text-[10px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 py-1 rounded flex items-center gap-1 transition-colors border border-slate-700">
                 <Plus size={10} /> Adicionar
             </button>
         </div>

         <div className="flex flex-col gap-2">
            {experiences.length === 0 && (
                <div className="text-center py-4 border border-dashed border-slate-800 rounded-lg">
                    <span className="text-xs text-slate-600 italic">Nenhuma experiência registrada.</span>
                </div>
            )}
            {experiences.map(exp => (
                <ExperienceRow 
                    key={exp.id}
                    experience={exp}
                    onUpdate={updateExperience}
                    onDelete={deleteExperience}
                />
            ))}
         </div>
      </div>

      {/* DIVIDER */}
      <div className="relative py-4 flex items-center justify-center">
         <div className="absolute inset-0 flex items-center">
             <div className="w-full border-t border-slate-700"></div>
         </div>
         <div className="relative bg-[#0f172a] px-2 text-slate-600">
             <div className="w-2 h-2 rotate-45 border border-slate-600 bg-slate-800"></div>
         </div>
      </div>

      {/* SECTION: ABILITIES */}
      <div className="flex flex-col gap-3">
        <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-400 flex items-center gap-2 px-1">
             <Book size={12} /> Habilidades
        </h3>

        {abilities.length === 0 && (
            <div className="flex flex-col items-center justify-center py-8 text-slate-600 gap-2 opacity-60">
            <Sparkles size={32} strokeWidth={1} />
            <p className="text-sm font-serif">Nenhuma habilidade adicionada.</p>
            </div>
        )}

        {abilities.map(ability => (
            <AbilityCard 
                key={ability.id} 
                ability={ability} 
                onUpdate={updateAbility} 
                onDelete={deleteAbility} 
            />
        ))}

        <button
            type="button"
            onClick={addAbility}
            className="w-full py-3 rounded-xl border border-dashed border-slate-700 text-slate-500 hover:text-cyan-400 hover:border-cyan-500/50 hover:bg-slate-800/50 transition-all flex items-center justify-center gap-2 group mt-2"
        >
            <Plus size={20} className="group-hover:scale-110 transition-transform" />
            <span className="text-sm font-bold uppercase tracking-wider">Adicionar Habilidade</span>
        </button>
      </div>

    </div>
  );
};

export default AbilitiesTab;