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
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] hover:text-brand-primary/70 transition-colors"
      >
        {selectedOption.label}
        <span className={`material-symbols-outlined text-[14px] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          expand_more
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -5, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -5, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={`absolute top-full mt-4 min-w-[120px] bg-brand-surface border border-brand-primary/10 shadow-2xl shadow-brand-primary/10 z-50 overflow-hidden ${align === 'right' ? 'right-0' : 'left-0'}`}
          >
            {/* Background pattern */}
            <div className="absolute inset-0 bg-grid-subtle opacity-[0.05] pointer-events-none" />
            
            <div className="flex flex-col relative z-10 p-1">
              {options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`text-left px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.1em] transition-all duration-300 ${
                    option.value === value 
                      ? 'text-brand-primary bg-brand-primary/5 pl-6' 
                      : 'text-brand-secondary hover:text-brand-primary hover:bg-brand-primary/5 hover:pl-5'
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
