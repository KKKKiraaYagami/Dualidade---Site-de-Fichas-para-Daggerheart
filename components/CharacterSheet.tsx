
import React, { useRef } from 'react';
import { CharacterData } from '../types';
import { User, Heart, Zap, Swords, Wind, Feather, Eye, BookOpen, Crown, Plus, Minus, Shield, Sparkles, ChevronDown, Camera, X, Footprints } from 'lucide-react';

interface CharacterSheetProps {
  data: CharacterData;
  onChange: (newData: CharacterData) => void;
}

const CLASS_OPTIONS: Record<string, string[]> = {
  'Patrulheiro': ['Rastreador', 'Treinador'],
  'Bardo': ['Beletrista', 'Trovador'],
  'Mago': ['Discípulo do Conhecimento', 'Discípulo da Guerra'],
  'Druida': ['Protetor dos Elementos', 'Protetor da Renovação'],
  'Feiticeiro': ['Elementalista', 'Primordialista'],
  'Guardião': ['Baluarte', 'Vingador'],
  'Guerreiro': ['Escolhido da Bravura', 'Escolhido da Matança'],
  'Ladino': ['Gatuno', 'Mafioso'],
  'Serafim': ['Portador Divino', 'Sentinela Alada']
};

const ANCESTRY_OPTIONS = [
  'Anão', 'Clank', 'Quacho', 'Galapa', 'Elfo', 'Humano', 'Drakona', 
  'Símio', 'Fada', 'Fungril', 'Fauno', 'Firbolg', 'Gigante', 
  'Goblin', 'Infernis', 'Katari', 'Orc', 'Pequenino'
].sort();

const CharacterSheet: React.FC<CharacterSheetProps> = ({ data, onChange }) => {
  const photoInputRef = useRef<HTMLInputElement>(null);

  const updateField = (field: keyof CharacterData, value: string) => {
    onChange({ ...data, [field]: value });
  };
  
  const updateNumberField = (field: keyof CharacterData, value: number) => {
    onChange({ ...data, [field]: value });
  };

  const updateClass = (newClass: string) => {
    // Reset subclass when class changes
    onChange({ 
        ...data, 
        class: newClass, 
        subclass: CLASS_OPTIONS[newClass]?.[0] || '' 
    });
  };

  const updateVital = (type: 'hp' | 'fatigue' | 'hope', sub: 'current' | 'max', value: number) => {
    onChange({
      ...data,
      [type]: {
        ...data[type],
        [sub]: value
      }
    });
  };

  const updateArmorSlots = (field: 'current' | 'max', value: number) => {
    const currentArmor = data.armor || { value: 0, slots: { current: 0, max: 0 } };
    
    onChange({ 
        ...data, 
        armor: { 
            ...currentArmor, 
            slots: { 
                ...currentArmor.slots, 
                [field]: value 
            } 
        } 
    });
  };

  const updateThreshold = (type: 'major' | 'severe', value: number) => {
    onChange({
      ...data,
      thresholds: {
        ...data.thresholds || { major: 0, severe: 0 },
        [type]: value
      }
    });
  };

  const updateAttribute = (attr: keyof CharacterData['attributes'], value: number) => {
    onChange({
      ...data,
      attributes: {
        ...data.attributes,
        [attr]: value
      }
    });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange({ ...data, photo: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange({ ...data, photo: undefined });
  };

  // Safe access to thresholds
  const major = data.thresholds?.major || 0;
  const severe = data.thresholds?.severe || 0;
  const massive = severe * 2;
  
  // Safe access to hope
  const hope = data.hope || { current: 2, max: 6 };

  // Safe access to armor
  const armor = data.armor || { value: 0, slots: { current: 0, max: 0 } };

  const attributesList = [
    { key: 'strength', label: 'Força', icon: <Swords size={16} />, color: 'text-red-400', border: 'border-red-400/30' },
    { key: 'agility', label: 'Agilidade', icon: <Wind size={16} />, color: 'text-cyan-400', border: 'border-cyan-400/30' },
    { key: 'finesse', label: 'Acuidade', icon: <Feather size={16} />, color: 'text-emerald-400', border: 'border-emerald-400/30' },
    { key: 'instinct', label: 'Instinto', icon: <Eye size={16} />, color: 'text-amber-400', border: 'border-amber-400/30' },
    { key: 'knowledge', label: 'Conhec.', icon: <BookOpen size={16} />, color: 'text-blue-400', border: 'border-blue-400/30' },
    { key: 'presence', label: 'Presença', icon: <Crown size={16} />, color: 'text-fuchsia-400', border: 'border-fuchsia-400/30' },
  ] as const;

  return (
    <div className="w-full flex flex-col gap-3 animate-[fadeIn_0.3s_ease-out] h-full overflow-y-auto scrollbar-thin px-1 pb-4">
      
      {/* HEADER */}
      <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-700/50 flex flex-col gap-2 shrink-0 shadow-sm">
        {/* Row 1: Name & Photo */}
        <div className="flex items-center gap-3 border-b border-slate-700/50 pb-2">
           {/* Photo Area */}
           <div 
             onClick={() => photoInputRef.current?.click()}
             className="relative w-32 h-32 rounded-xl bg-slate-800 border-2 border-slate-700 flex items-center justify-center shrink-0 cursor-pointer overflow-hidden group hover:border-slate-500 transition-colors shadow-inner"
           >
             <input 
               type="file" 
               ref={photoInputRef} 
               onChange={handlePhotoUpload} 
               className="hidden" 
               accept="image/*"
             />
             {data.photo ? (
               <>
                 <img src={data.photo} alt="Personagem" className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Camera size={24} className="text-white drop-shadow-md" />
                 </div>
                 <button 
                   onClick={removePhoto} 
                   className="absolute top-0 right-0 p-0.5 bg-red-500/80 text-white rounded-bl opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                 >
                   <X size={14} />
                 </button>
               </>
             ) : (
               <div className="flex flex-col items-center gap-1 text-slate-500 group-hover:text-slate-300 transition-colors">
                  <User size={32} />
                  <span className="text-[9px] uppercase font-bold">Foto</span>
               </div>
             )}
           </div>

           <input 
             type="text" 
             placeholder="Nome do Personagem"
             value={data.name}
             onChange={(e) => updateField('name', e.target.value)}
             className="bg-transparent w-full text-lg md:text-xl font-bold text-white placeholder-slate-600 focus:outline-none focus:placeholder-slate-700 min-w-0"
           />
        </div>
        
        {/* Row 2: Ancestry, Class (Stack on mobile, Row on tablet) */}
        <div className="flex flex-col sm:flex-row gap-2">
           <div className="flex-1 min-w-0 flex gap-2">
              {/* Ancestry 1 */}
              <div className="flex-1 min-w-0 relative group">
                <label className="text-[10px] text-slate-500 uppercase font-bold ml-1 block mb-1">Ancestralidade 1</label>
                <div className="relative">
                  <select 
                      value={data.ancestry1 || ''}
                      onChange={(e) => updateField('ancestry1', e.target.value)}
                      className="w-full bg-slate-800/50 rounded-lg pl-3 pr-6 py-2 text-xs md:text-sm text-slate-200 border border-slate-700 focus:border-slate-500 focus:outline-none transition-colors appearance-none"
                  >
                      <option value="">Selecione...</option>
                      {ANCESTRY_OPTIONS.map(opt => (
                          <option key={opt} value={opt}>{opt}</option>
                      ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-1 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                </div>
              </div>

              {/* Ancestry 2 */}
              <div className="flex-1 min-w-0 relative group">
                <label className="text-[10px] text-slate-500 uppercase font-bold ml-1 block mb-1">Ancestralidade 2</label>
                <div className="relative">
                  <select 
                      value={data.ancestry2 || ''}
                      onChange={(e) => updateField('ancestry2', e.target.value)}
                      className="w-full bg-slate-800/50 rounded-lg pl-3 pr-6 py-2 text-xs md:text-sm text-slate-200 border border-slate-700 focus:border-slate-500 focus:outline-none transition-colors appearance-none"
                  >
                      <option value="">(Nenhuma)</option>
                      {ANCESTRY_OPTIONS.map(opt => (
                          <option key={opt} value={opt}>{opt}</option>
                      ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-1 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                </div>
              </div>
           </div>

           <div className="flex-1 min-w-0 relative group">
              <label className="text-[10px] text-slate-500 uppercase font-bold ml-1 block mb-1">Classe</label>
               <div className="relative">
                 <select 
                    value={data.class}
                    onChange={(e) => updateClass(e.target.value)}
                    className="w-full bg-slate-800/50 rounded-lg pl-3 pr-8 py-2 text-sm text-slate-200 border border-slate-700 focus:border-slate-500 focus:outline-none transition-colors appearance-none"
                 >
                    <option value="">Selecione...</option>
                    {Object.keys(CLASS_OPTIONS).sort().map(cls => (
                        <option key={cls} value={cls}>{cls}</option>
                    ))}
                 </select>
                 <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
               </div>
           </div>
        </div>

        {/* Row 3: Subclass, Level, Proficiency */}
        <div className="flex gap-2">
           {/* Subclass */}
           <div className="flex-[3] min-w-0 relative">
              <label className="text-[10px] text-slate-500 uppercase font-bold ml-1 block mb-1">Subclasse</label>
               <div className="relative">
                 <select 
                    value={data.subclass || ''}
                    onChange={(e) => updateField('subclass', e.target.value)}
                    className="w-full bg-slate-800/50 rounded-lg pl-3 pr-8 py-2 text-sm text-slate-200 border border-slate-700 focus:border-slate-500 focus:outline-none transition-colors appearance-none disabled:opacity-50"
                    disabled={!data.class}
                 >
                    <option value="">{data.class ? "Selecione..." : "-"}</option>
                    {data.class && CLASS_OPTIONS[data.class]?.map(sub => (
                        <option key={sub} value={sub}>{sub}</option>
                    ))}
                 </select>
                 <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
               </div>
           </div>

           {/* Level */}
           <div className="w-14 shrink-0">
              <label className="text-[10px] text-slate-500 uppercase font-bold ml-1 block mb-1 text-center">Nível</label>
              <input 
                type="number" 
                value={data.level || 1}
                onChange={(e) => updateNumberField('level', parseInt(e.target.value) || 1)}
                className="w-full bg-slate-800/50 rounded-lg px-1 py-2 text-sm font-bold text-center text-indigo-300 border border-slate-700 focus:border-indigo-500 focus:outline-none transition-colors"
              />
           </div>

            {/* Proficiency */}
           <div className="w-14 shrink-0">
              <label className="text-[10px] text-slate-500 uppercase font-bold ml-1 block mb-1 text-center">Prof.</label>
              <input 
                type="number" 
                value={data.proficiency || 1}
                onChange={(e) => updateNumberField('proficiency', parseInt(e.target.value) || 1)}
                className="w-full bg-slate-800/50 rounded-lg px-1 py-2 text-sm font-bold text-center text-amber-300 border border-slate-700 focus:border-amber-500 focus:outline-none transition-colors"
              />
           </div>
        </div>
      </div>

      {/* VITALS */}
      <div className="grid grid-cols-2 gap-2 shrink-0">
        {/* HP */}
        <div className="bg-slate-900/60 p-2 rounded-xl border border-rose-900/30 relative overflow-hidden flex flex-col justify-between gap-1 shadow-sm">
           {/* Header Row */}
           <div className="flex justify-between items-center relative z-10 px-1">
              <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-rose-400 flex items-center gap-1.5">
                 <Heart size={12} className="fill-rose-400/20" /> Vida
              </h3>
           </div>
           
           {/* Controls Row */}
           <div className="flex items-center justify-between gap-1 relative z-10 bg-slate-950/30 rounded-lg p-1 border border-rose-900/20">
              <button onClick={() => updateVital('hp', 'current', data.hp.current - 1)} className="w-7 h-7 flex items-center justify-center bg-slate-800 hover:bg-rose-900/40 rounded text-slate-400 hover:text-rose-200 transition-colors border border-slate-700/50 active:scale-95 shrink-0"><Minus size={14}/></button>
              
              <div className="flex flex-col items-center flex-1 min-w-0">
                 <div className="flex items-baseline gap-0.5 justify-center w-full">
                    <input 
                        type="number"
                        value={data.hp.current}
                        onChange={(e) => updateVital('hp', 'current', parseInt(e.target.value) || 0)}
                        className="w-9 bg-transparent text-center font-serif text-xl font-bold text-white focus:outline-none p-0 min-w-0"
                    />
                    <span className="text-slate-500 text-sm">/</span>
                    <input 
                        type="number"
                        value={data.hp.max}
                        onChange={(e) => updateVital('hp', 'max', parseInt(e.target.value) || 0)}
                        className="w-8 bg-transparent text-center font-bold text-slate-400 text-xs focus:outline-none focus:text-rose-300 border-b border-dashed border-slate-600 focus:border-rose-400 min-w-0"
                    />
                 </div>
              </div>

              <button onClick={() => updateVital('hp', 'current', data.hp.current + 1)} className="w-7 h-7 flex items-center justify-center bg-slate-800 hover:bg-rose-900/40 rounded text-slate-400 hover:text-rose-200 transition-colors border border-slate-700/50 active:scale-95 shrink-0"><Plus size={14}/></button>
           </div>
           
           {/* Progress Bar */}
           <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700/50 mt-0.5 mx-auto">
              <div 
                className="h-full bg-gradient-to-r from-rose-700 via-rose-500 to-rose-400 transition-all duration-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]"
                style={{ width: `${Math.min(100, Math.max(0, (data.hp.current / (data.hp.max || 1)) * 100))}%` }}
              ></div>
           </div>
        </div>

        {/* FATIGUE - Symmetric to HP */}
        <div className="bg-slate-900/60 p-2 rounded-xl border border-yellow-900/30 relative overflow-hidden flex flex-col justify-between gap-1 shadow-sm">
             {/* Header Row */}
           <div className="flex justify-between items-center relative z-10 px-1">
              <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-yellow-400 flex items-center gap-1.5">
                 <Zap size={12} className="fill-yellow-400/20" /> Fadiga
              </h3>
           </div>
           
           {/* Controls Row */}
           <div className="flex items-center justify-between gap-1 relative z-10 bg-slate-950/30 rounded-lg p-1 border border-yellow-900/20">
              <button onClick={() => updateVital('fatigue', 'current', data.fatigue.current - 1)} className="w-7 h-7 flex items-center justify-center bg-slate-800 hover:bg-yellow-900/40 rounded text-slate-400 hover:text-yellow-200 transition-colors border border-slate-700/50 active:scale-95 shrink-0"><Minus size={14}/></button>
              
              <div className="flex flex-col items-center flex-1 min-w-0">
                 <div className="flex items-baseline gap-0.5 justify-center w-full">
                    <input 
                        type="number"
                        value={data.fatigue.current}
                        onChange={(e) => updateVital('fatigue', 'current', parseInt(e.target.value) || 0)}
                        className="w-9 bg-transparent text-center font-serif text-xl font-bold text-white focus:outline-none p-0 min-w-0"
                    />
                    <span className="text-slate-500 text-sm">/</span>
                    <input 
                        type="number"
                        value={data.fatigue.max}
                        onChange={(e) => updateVital('fatigue', 'max', parseInt(e.target.value) || 0)}
                        className="w-8 bg-transparent text-center font-bold text-slate-400 text-xs focus:outline-none focus:text-yellow-300 border-b border-dashed border-slate-600 focus:border-yellow-400 min-w-0"
                    />
                 </div>
              </div>

              <button onClick={() => updateVital('fatigue', 'current', data.fatigue.current + 1)} className="w-7 h-7 flex items-center justify-center bg-slate-800 hover:bg-yellow-900/40 rounded text-slate-400 hover:text-yellow-200 transition-colors border border-slate-700/50 active:scale-95 shrink-0"><Plus size={14}/></button>
           </div>
           
           {/* Progress Bar */}
           <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700/50 mt-0.5 mx-auto">
              <div 
                className="h-full bg-gradient-to-r from-yellow-700 via-yellow-500 to-yellow-400 transition-all duration-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]"
                style={{ width: `${Math.min(100, Math.max(0, (data.fatigue.current / (data.fatigue.max || 1)) * 100))}%` }}
              ></div>
           </div>
        </div>

        {/* HOPE - Full Width */}
        <div className="col-span-2 bg-slate-900/60 p-2 rounded-xl border border-cyan-900/30 relative overflow-hidden flex flex-col justify-between gap-1 shadow-sm">
             {/* Header Row */}
           <div className="flex justify-between items-center relative z-10 px-1">
              <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-cyan-400 flex items-center gap-1.5">
                 <Sparkles size={12} className="fill-cyan-400/20" /> Esperança
              </h3>
           </div>
           
           {/* Controls Row */}
           <div className="flex items-center justify-between gap-1 relative z-10 bg-slate-950/30 rounded-lg p-1 border border-cyan-900/20">
              <button onClick={() => updateVital('hope', 'current', hope.current - 1)} className="w-8 h-7 flex items-center justify-center bg-slate-800 hover:bg-cyan-900/40 rounded text-slate-400 hover:text-cyan-200 transition-colors border border-slate-700/50 active:scale-95 shrink-0"><Minus size={14}/></button>
              
              <div className="flex flex-col items-center flex-1 min-w-0">
                 <div className="flex items-baseline gap-1 justify-center w-full">
                    <input 
                        type="number"
                        value={hope.current}
                        onChange={(e) => updateVital('hope', 'current', parseInt(e.target.value) || 0)}
                        className="w-12 bg-transparent text-center font-serif text-xl font-bold text-white focus:outline-none p-0 min-w-0"
                    />
                    <span className="text-slate-500 text-sm">/</span>
                    <input 
                        type="number"
                        value={hope.max}
                        onChange={(e) => updateVital('hope', 'max', parseInt(e.target.value) || 0)}
                        className="w-10 bg-transparent text-center font-bold text-slate-400 text-xs focus:outline-none focus:text-cyan-300 border-b border-dashed border-slate-600 focus:border-cyan-400 min-w-0"
                    />
                 </div>
              </div>

              <button onClick={() => updateVital('hope', 'current', hope.current + 1)} className="w-8 h-7 flex items-center justify-center bg-slate-800 hover:bg-cyan-900/40 rounded text-slate-400 hover:text-cyan-200 transition-colors border border-slate-700/50 active:scale-95 shrink-0"><Plus size={14}/></button>
           </div>
           
           {/* Progress Bar */}
           <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700/50 mt-0.5 mx-auto">
              <div 
                className="h-full bg-gradient-to-r from-cyan-700 via-cyan-500 to-cyan-400 transition-all duration-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                style={{ width: `${Math.min(100, Math.max(0, (hope.current / (hope.max || 1)) * 100))}%` }}
              ></div>
           </div>
        </div>
      </div>

      {/* ARMOR AND EVASION SECTION */}
      <div className="flex gap-2 shrink-0">
         {/* EVASION */}
         <div className="bg-slate-900/60 p-2 rounded-xl border border-emerald-900/30 relative overflow-hidden flex flex-col items-center justify-center gap-1 shadow-sm w-24">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 flex items-center gap-1">
               <Wind size={12} className="text-emerald-400 fill-emerald-400/20" /> Evasão
            </h3>
            <input 
               type="number"
               value={data.evasion || 0}
               onChange={(e) => updateNumberField('evasion', parseInt(e.target.value) || 0)}
               className="w-full bg-transparent text-center font-serif text-3xl font-bold text-white focus:outline-none p-0 z-10"
            />
         </div>

         {/* ARMOR SLOTS */}
         <div className="flex-1 bg-slate-900/60 p-2 rounded-xl border border-orange-900/30 relative overflow-hidden flex flex-col justify-between gap-1 shadow-sm">
             <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-orange-400 flex items-center gap-1.5 z-10 px-1">
                <Shield size={12} className="text-orange-400 fill-orange-400/20" /> Armadura e Slots
             </h3>
             
             <div className="flex items-center justify-between gap-1 relative z-10 bg-slate-950/30 rounded-lg p-1 border border-orange-900/20">
                <button onClick={() => updateArmorSlots('current', armor.slots.current - 1)} className="w-8 h-7 flex items-center justify-center bg-slate-800 hover:bg-orange-900/40 rounded text-slate-400 hover:text-orange-200 transition-colors border border-slate-700/50 active:scale-95 shrink-0"><Minus size={14}/></button>
                
                <div className="flex flex-col items-center flex-1 min-w-0">
                   <div className="flex items-baseline gap-1 justify-center w-full">
                      <input 
                          type="number"
                          value={armor.slots.current}
                          onChange={(e) => updateArmorSlots('current', parseInt(e.target.value) || 0)}
                          className="w-12 bg-transparent text-center font-serif text-xl font-bold text-white focus:outline-none p-0 min-w-0"
                      />
                      <span className="text-slate-500 text-sm">/</span>
                      <input 
                          type="number"
                          value={armor.slots.max}
                          onChange={(e) => updateArmorSlots('max', parseInt(e.target.value) || 0)}
                          className="w-10 bg-transparent text-center font-bold text-slate-400 text-xs focus:outline-none focus:text-orange-300 border-b border-dashed border-slate-600 focus:border-orange-400 min-w-0"
                      />
                   </div>
                </div>

                <button onClick={() => updateArmorSlots('current', armor.slots.current + 1)} className="w-8 h-7 flex items-center justify-center bg-slate-800 hover:bg-orange-900/40 rounded text-slate-400 hover:text-orange-200 transition-colors border border-slate-700/50 active:scale-95 shrink-0"><Plus size={14}/></button>
             </div>
             
             {/* Progress Bar for Armor */}
             <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700/50 mt-0.5 mx-auto">
                <div 
                  className="h-full bg-gradient-to-r from-orange-700 via-orange-500 to-orange-400 transition-all duration-500 shadow-[0_0_10px_rgba(251,146,60,0.5)]"
                  style={{ width: `${Math.min(100, Math.max(0, (armor.slots.current / (armor.slots.max || 1)) * 100))}%` }}
                ></div>
             </div>
         </div>
      </div>

      {/* DAMAGE THRESHOLDS */}
      <div className="bg-slate-900/60 p-2 rounded-xl border border-slate-700/50 flex flex-col gap-2 shrink-0 shadow-sm">
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 ml-1 flex items-center gap-2">
            <Shield size={12} className="text-slate-600" />
            Limiares de Dano
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {/* Menor */}
            <div className="bg-slate-800/40 rounded-lg p-1.5 border border-slate-700/50 flex flex-col items-center justify-center gap-0.5">
                <span className="text-[9px] uppercase font-bold text-slate-400">Menor</span>
                <span className="text-sm font-bold text-slate-300">{major > 0 ? `< ${major}` : '-'}</span>
            </div>

            {/* Maior */}
            <div className="bg-slate-800/40 rounded-lg p-1.5 border border-amber-900/30 flex flex-col items-center justify-center gap-0.5">
                <span className="text-[9px] uppercase font-bold text-amber-500/80">Maior</span>
                <input
                  type="number"
                  value={major || ''}
                  onChange={(e) => updateThreshold('major', parseInt(e.target.value) || 0)}
                  placeholder="0"
                  className="w-full bg-transparent text-center font-bold text-lg text-amber-400 focus:outline-none p-0"
                />
            </div>

            {/* Severo */}
            <div className="bg-slate-800/40 rounded-lg p-1.5 border border-orange-900/30 flex flex-col items-center justify-center gap-0.5">
                <span className="text-[9px] uppercase font-bold text-orange-500/80">Severo</span>
                <input
                  type="number"
                  value={severe || ''}
                  onChange={(e) => updateThreshold('severe', parseInt(e.target.value) || 0)}
                  placeholder="0"
                  className="w-full bg-transparent text-center font-bold text-lg text-orange-400 focus:outline-none p-0"
                />
            </div>

            {/* Massivo */}
            <div className="bg-slate-800/40 rounded-lg p-1.5 border border-red-900/30 flex flex-col items-center justify-center gap-0.5">
                <span className="text-[9px] uppercase font-bold text-red-500/80">Massivo</span>
                <span className="text-sm font-bold text-red-400">{massive > 0 ? `≥ ${massive}` : '-'}</span>
            </div>
        </div>
      </div>

      {/* ATTRIBUTES */}
      <div className="flex-1 min-h-0 flex flex-col gap-2">
         <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1 flex items-center gap-2 mt-1">
            <span className="w-4 h-0.5 bg-slate-600 rounded-full"></span>
            Atributos
            <span className="flex-1 h-px bg-slate-800"></span>
         </h3>
         <div className="grid grid-cols-2 gap-2 pb-2">
            {attributesList.map((attr) => (
               <div key={attr.key} className={`bg-slate-800/40 p-2 sm:p-3 rounded-xl border ${attr.border} flex items-center justify-between transition-all hover:bg-slate-800/60 shadow-sm group`}>
                  <div className="flex flex-col gap-1 z-10 min-w-0 flex-1">
                     <div className="flex items-center gap-1.5 sm:gap-2">
                        <div className={`p-1.5 rounded-lg bg-slate-900/50 ${attr.color} shrink-0`}>{attr.icon}</div>
                        <span className="text-[10px] sm:text-xs md:text-sm uppercase font-bold text-slate-300 truncate group-hover:text-white transition-colors">{attr.label}</span>
                     </div>
                  </div>
                  <div className="flex items-center z-10 bg-slate-950/40 rounded-lg px-1 border border-slate-800 group-hover:border-slate-600 transition-colors shrink-0">
                    <input 
                      type="number"
                      placeholder="+0"
                      value={data.attributes[attr.key as keyof CharacterData['attributes']] || 0}
                      onChange={(e) => updateAttribute(attr.key as keyof CharacterData['attributes'], parseInt(e.target.value) || 0)}
                      className="w-10 sm:w-12 bg-transparent text-center text-white font-bold text-lg sm:text-xl py-1 focus:outline-none"
                    />
                  </div>
               </div>
            ))}
         </div>
      </div>

    </div>
  );
};

export default CharacterSheet;
