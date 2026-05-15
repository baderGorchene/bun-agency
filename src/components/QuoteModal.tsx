import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  planDetails: {
    title: string;
    price?: number;
    features?: string[];
  };
}

export default function QuoteModal({ isOpen, onClose, planDetails }: QuoteModalProps) {
  const { t } = useTranslation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic for form submission would go here
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-primary/20 backdrop-blur-sm z-[100] cursor-pointer"
          />
          
          {/* Modal Container */}
          <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-[101] p-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-brand-paper w-full max-w-4xl max-h-[90vh] overflow-y-auto pointer-events-auto border border-brand-primary shadow-2xl relative"
            >
              {/* Close Button */}
              <button 
                onClick={onClose}
                className="absolute top-6 right-6 w-10 h-10 border border-brand-primary/20 rounded-full flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all duration-300 z-10"
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>

              <div className="flex flex-col md:flex-row">
                {/* Left Side: Summary */}
                <div className="flex-1 p-12 bg-white border-b md:border-b-0 md:border-r border-brand-primary/10">
                  <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-brand-primary/40 block mb-6">Selection Summary</span>
                  <h2 className="text-4xl font-serif mb-8 text-brand-primary">{planDetails.title}</h2>
                  
                  {planDetails.price !== undefined && (
                    <div className="mb-12">
                      <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-primary/40 block mb-2">Estimated Investment</span>
                      <div className="text-5xl font-serif">${planDetails.price.toLocaleString()}</div>
                    </div>
                  )}

                  {planDetails.features && planDetails.features.length > 0 && (
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-primary/40 block mb-6">Included Features</span>
                      <ul className="space-y-4">
                        {planDetails.features.map((f, i) => (
                          <li key={i} className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-brand-secondary">
                            <span className="w-1.5 h-1.5 bg-brand-primary rotate-45" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Right Side: Form */}
                <div className="flex-[1.2] p-12">
                  <h3 className="text-2xl font-serif mb-10">Client Details</h3>
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                        <label className="text-[9px] font-bold uppercase tracking-widest text-brand-primary/60">Full Name</label>
                        <input required type="text" className="w-full bg-transparent border-b border-brand-primary/20 py-3 focus:outline-none focus:border-brand-primary transition-colors text-sm" placeholder="e.g. John Doe" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[9px] font-bold uppercase tracking-widest text-brand-primary/60">Email Address</label>
                        <input required type="email" className="w-full bg-transparent border-b border-brand-primary/20 py-3 focus:outline-none focus:border-brand-primary transition-colors text-sm" placeholder="e.g. john@company.com" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[9px] font-bold uppercase tracking-widest text-brand-primary/60">Phone Number</label>
                      <input required type="tel" className="w-full bg-transparent border-b border-brand-primary/20 py-3 focus:outline-none focus:border-brand-primary transition-colors text-sm" placeholder="+1 (555) 000-0000" />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[9px] font-bold uppercase tracking-widest text-brand-primary/60">Project Brief</label>
                      <textarea className="w-full bg-transparent border border-brand-primary/20 p-4 min-h-[120px] focus:outline-none focus:border-brand-primary transition-colors text-sm" placeholder="Tell us more about your vision..." />
                    </div>

                    <button type="submit" className="btn-invert w-full py-6 text-[10px] font-bold uppercase tracking-[0.4em]">
                      Request Proposal
                    </button>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
