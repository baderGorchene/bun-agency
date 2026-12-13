import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface DropdownOption {
  value: string;
  label: string;
}

interface DropdownProps {
  options: DropdownOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
  align?: 'left' | 'right';
}

export function Dropdown({ options, value, onChange, className = '', align = 'left' }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find(o => o.value === value) || options[0];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`relative ${className}`} ref={containerRef}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 font-accent text-xs font-semibold uppercase tracking-[0.12em] text-brand-ink hover:text-brand-secondary transition-colors py-1"
      >
        {selectedOption.label}
        <span className={`material-symbols-outlined text-[15px] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          expand_more
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -5, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -5, scale: 0.96 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            role="listbox"
            className={`absolute top-full mt-3 min-w-[140px] bg-white border border-brand-ink/15 shadow-[4px_4px_0px_rgba(11,11,15,0.08)] z-50 overflow-hidden ${align === 'right' ? 'end-0' : 'start-0'}`}
          >
            <div className="flex flex-col p-1">
              {options.map((option) => (
                <button
                  type="button"
                  role="option"
                  aria-selected={option.value === value}
                  key={option.value}
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`text-start px-3.5 py-2.5 font-accent text-xs uppercase tracking-[0.12em] transition-all duration-200 ${
                    option.value === value
                      ? 'text-brand-ink bg-brand-bg border-s-2 border-brand-accent font-semibold'
                      : 'text-brand-secondary hover:text-brand-ink hover:bg-brand-bg'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
