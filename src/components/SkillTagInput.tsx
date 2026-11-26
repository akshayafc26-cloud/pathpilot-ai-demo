import { useState, type KeyboardEvent } from 'react';
import { Plus, X } from 'lucide-react';

interface SkillTagInputProps {
  label: string;
  items: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  suggestions?: string[];
}

export function SkillTagInput({
  label,
  items,
  onChange,
  placeholder = 'Type an item and press Enter',
  suggestions = [],
}: SkillTagInputProps) {
  const [draft, setDraft] = useState('');

  const addItem = (raw: string) => {
    const cleaned = raw.trim();
    if (!cleaned) return;
    if (items.some((existing) => existing.toLowerCase() === cleaned.toLowerCase())) {
      setDraft('');
      return;
    }
    onChange([...items, cleaned]);
    setDraft('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addItem(draft);
    }
  };

  const removeItem = (idx: number) => {
    onChange(items.filter((_, i) => i !== idx));
  };

  const unusedSuggestions = suggestions.filter(
    (s) => !items.some((existing) => existing.toLowerCase() === s.toLowerCase())
  );

  return (
    <div className="space-y-2.5">
      <label className="block text-sm font-medium text-slate-200">{label}</label>
      <div className="flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="flex-1 min-w-0 rounded-lg border border-slate-800 bg-[#060B18] px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
        />
        <button
          type="button"
          onClick={() => addItem(draft)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-sm font-medium text-slate-200 hover:border-teal-500/60 hover:text-teal-300 transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="h-4 w-4" />
          Add
        </button>
      </div>

      {items.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1">
          {items.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-[#10192E] px-2.5 py-1 text-xs font-medium text-slate-200"
            >
              <span>{item}</span>
              <button
                type="button"
                onClick={() => removeItem(idx)}
                aria-label={`Remove ${item}`}
                className="text-slate-400 hover:text-rose-400 transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </span>
          ))}
        </div>
      )}

      {unusedSuggestions.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 pt-1 text-xs text-slate-400">
          <span className="mr-1 text-slate-500">Quick add:</span>
          {unusedSuggestions.slice(0, 5).map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => addItem(suggestion)}
              className="rounded border border-slate-800 bg-slate-900/60 px-2 py-0.5 text-xs text-slate-300 hover:border-teal-500/50 hover:text-teal-300 transition-colors whitespace-nowrap shrink-0"
            >
              + {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
