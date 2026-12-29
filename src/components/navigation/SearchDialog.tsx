import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Search, CornerDownLeft } from 'lucide-react';
import { SEARCH_INDEX } from '../../lib/navigation';
import { safeSearchTerm, track } from '../../lib/track';

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (href: string) => void;
}

export function SearchDialog({ open, onClose, onNavigate }: SearchDialogProps) {
  const prefersReduced = useReducedMotion();
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SEARCH_INDEX;
    return SEARCH_INDEX.filter((item) =>
      `${item.label} ${item.description} ${item.category}`.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setIndex(0);
    const t = window.setTimeout(() => inputRef.current?.focus(), 30);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  // Searches that find nothing show what visitors expected to see here.
  useEffect(() => {
    const term = results.length === 0 ? safeSearchTerm(query) : null;
    if (!open || !term) return;
    const t = window.setTimeout(() => track('search_no_results', { term }), 1500);
    return () => window.clearTimeout(t);
  }, [open, query, results.length]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIndex((i) => Math.min(i + 1, results.length - 1));
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setIndex((i) => Math.max(i - 1, 0));
    }
    if (e.key === 'Enter' && results[index]) onNavigate(results[index].href);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh] bg-black/40 backdrop-blur-[2px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            onKeyDown={onKeyDown}
            initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.2, 0.8, 0.2, 1] }}
            className="w-full max-w-xl bg-[var(--surface)] border border-[var(--border-strong)] shadow-[0_30px_80px_-20px_rgba(0,0,0,.45)] rounded-[2px] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 h-14 border-b border-[var(--border)]">
              <Search className="w-4 h-4 text-[var(--ink-muted)]" aria-hidden="true" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search"
                aria-label="Search"
                aria-controls="search-results"
                className="flex-1 bg-transparent outline-none text-body text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
              />
              <kbd className="text-small text-[var(--ink-muted)] border border-[var(--border)] px-1.5 py-0.5 rounded-[2px]">Esc</kbd>
            </div>
            <ul id="search-results" role="listbox" className="max-h-[50vh] overflow-y-auto py-2">
              {results.length === 0 && (
                <li className="px-4 py-6 text-small text-[var(--ink-muted)]">
                  Nothing matches “{query}”. Try “pricing” or “team”.
                </li>
              )}
              {results.map((item, i) => (
                <li key={`${item.category}-${item.label}`} role="option" aria-selected={i === index}>
                  <button
                    type="button"
                    onMouseEnter={() => setIndex(i)}
                    onClick={() => onNavigate(item.href)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 text-left cursor-pointer ${
                      i === index ? 'bg-[var(--accent-soft)]' : ''
                    }`}
                  >
                    <item.icon className="w-4 h-4 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
                    <span className="flex-1 min-w-0">
                      <span className="block text-small text-[var(--ink)]">{item.label}</span>
                      <span className="block text-small text-[var(--ink-muted)] truncate">{item.description}</span>
                    </span>
                    <span className="text-small text-[var(--ink-muted)]">{item.category}</span>
                    {i === index && <CornerDownLeft className="w-3.5 h-3.5 text-[var(--ink-muted)]" aria-hidden="true" />}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
