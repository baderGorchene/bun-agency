import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';

export default function Contact() {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-brand-paper">
      {/* Base subtle grid */}
      <div className="absolute top-0 right-0 w-full h-full bg-grid-subtle opacity-10 pointer-events-none z-0" />

      <GeometricDecorations />

      <div className="max-w-7xl mx-auto px-6 py-32 md:py-48 md:px-12 relative z-10">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-start relative">

          {/* Left Column - Typography & Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Accent Shapes behind text */}
            <motion.div
              className="absolute -top-16 -left-12 w-48 h-48 border-[0.5px] border-brand-primary/20 rounded-full mix-blend-multiply"
              animate={{ rotate: 360, scale: [1, 1.1, 1] }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute -top-8 -left-20 w-32 h-32 border-[0.5px] border-brand-primary/20 border-dashed rounded-full mix-blend-multiply"
              animate={{ rotate: -360 }}
              transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            />

            <div className="relative z-10">
              <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-brand-primary/40 flex items-center gap-4 mb-8">
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: 32 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="h-[1px] bg-brand-primary/40 block"
                />
                {t('contact.label')}
              </span>

              <h1 className="text-6xl md:text-[7rem] font-serif text-brand-primary mb-8 leading-[0.9] tracking-tighter relative">
                {t('contact.title1')} <br />
                <span className="italic relative inline-block">
                  {t('contact.title2')}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.8, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute -bottom-2 left-0 w-full h-[2px] bg-brand-primary/20 origin-left"
                  />
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-brand-secondary max-w-md leading-relaxed mb-16 font-medium relative">
                {t('contact.desc')}
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: 1, duration: 1 }}
                  className="absolute -left-6 top-2 bottom-2 w-[2px] bg-brand-primary/10 origin-top"
                />
              </p>

              <div className="space-y-10 relative">
                <ContactInfo icon="mail" label="Electronic Mail" value="hello@bunagency.com" index={0} />
                <ContactInfo icon="location_on" label="Virtual Presence" value="Distributed Worldwide" index={1} />
                <ContactInfo icon="schedule" label="Response Vector" value="Within 24 Hours" index={2} />
              </div>
            </div>
          </motion.div>

          {/* Right Column - Form with Complex Geometric Framing */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative lg:pl-16 pt-12 lg:pt-0"
          >
            {/* Complex Geometric Frame */}
            <div className="absolute inset-0 pointer-events-none hidden md:block z-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="w-full h-full relative"
              >
                <div className="absolute top-0 left-12 w-12 h-12 border-t-[1.5px] border-l-[1.5px] border-brand-primary/30" />
                <div className="absolute top-0 right-0 w-12 h-12 border-t-[1.5px] border-r-[1.5px] border-brand-primary/30" />
                <div className="absolute bottom-0 left-12 w-12 h-12 border-b-[1.5px] border-l-[1.5px] border-brand-primary/30" />
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-[1.5px] border-r-[1.5px] border-brand-primary/30" />

                {/* Animated scanning line */}
                <motion.div
                  className="absolute left-12 right-0 h-[1px] bg-brand-primary/20"
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                />
              </motion.div>
            </div>

            <div className="bg-white/90 backdrop-blur-xl border border-brand-primary/10 p-8 md:p-16 shadow-2xl shadow-brand-primary/5 relative z-10 overflow-hidden">
              <div className="bg-diagonal-stripe absolute inset-0 opacity-10 pointer-events-none" />

              {/* Rotating Badge on the form */}
              <motion.div
                className="absolute -top-6 -right-6 w-24 h-24 bg-brand-primary text-white rounded-full flex flex-col items-center justify-center text-[8px] uppercase font-bold tracking-widest p-2 text-center leading-tight shadow-xl shadow-brand-primary/20 hidden md:flex z-20 mix-blend-difference"
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              >
                <img src="/logo-bun.png" alt="Bun" width={40} height={40} className="invert" />
              </motion.div>

              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                    transition={{ duration: 0.4 }}
                    onSubmit={handleSubmit}
                    className="space-y-12 relative z-10"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <InputField label="Identity" placeholder="Full Name" index={0} />
                      <InputField label="Channel" placeholder="Email Address" type="email" index={1} />
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6, duration: 0.6 }}
                      className="relative group"
                    >
                      <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-primary/40 block mb-3 group-focus-within:text-brand-primary transition-colors">Project Vector</label>
                      <select className="w-full input-editorial bg-transparent appearance-none cursor-pointer">
                        <option>Core Service / Social</option>
                        <option>Identity / Branding</option>
                        <option>Digital / Website</option>
                        <option>Advanced Systems</option>
                      </select>
                      <motion.span
                        className="material-symbols-outlined absolute right-0 bottom-3 text-lg pointer-events-none text-brand-primary/40 group-hover:text-brand-primary transition-colors"
                        whileHover={{ y: 2 }}
                      >
                        expand_more
                      </motion.span>
                      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-brand-primary/10 group-hover:bg-brand-primary/30 transition-colors" />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7, duration: 0.6 }}
                    >
                      <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-primary/40 block mb-4">Transmission Payload</label>
                      <div className="relative group">
                        <textarea
                          rows={5}
                          className="w-full input-editorial resize-none bg-brand-paper/30 p-4 border border-brand-primary/10 group-focus-within:border-brand-primary/40 transition-colors focus:bg-white"
                          placeholder="Project details, goals, and timeline..."
                          required
                        ></textarea>
                        <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-brand-primary/40" />
                        <div className="absolute bottom-1 right-0 w-2 h-2 border-b border-r border-brand-primary/40" />
                      </div>
                    </motion.div>

                    <motion.button
                      type="submit"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8, duration: 0.6 }}
                      className="w-full btn-invert py-6 text-[10px] font-bold uppercase tracking-[0.4em] scale-100 active:scale-95 transition-all relative overflow-hidden group"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-4">
                        Send Briefing
                        <span className="material-symbols-outlined text-sm transition-transform duration-300 group-hover:translate-x-2">trending_flat</span>
                      </span>
                      <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                    </motion.button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                    animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    className="text-center py-24 relative z-10 flex flex-col items-center"
                  >
                    <motion.div
                      className="w-24 h-24 bg-brand-primary text-white rounded-full flex items-center justify-center mb-10 relative"
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", damping: 15 }}
                    >
                      <motion.div
                        className="absolute inset-0 rounded-full border-2 border-brand-primary/20"
                        animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <span className="material-symbols-outlined text-4xl">done_all</span>
                    </motion.div>
                    <h2 className="text-4xl md:text-5xl font-serif mb-6 text-brand-primary">Transmission Received.</h2>
                    <p className="text-brand-secondary mb-12 max-w-sm leading-relaxed">Our strategic team is reviewing your vector parameters. A representative will initiate contact shortly.</p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-[10px] font-bold uppercase tracking-widest text-brand-primary hover:text-brand-secondary transition-colors relative group"
                    >
                      Initialize New Transmission
                      <motion.span
                        className="absolute -bottom-2 left-0 w-0 h-[1px] bg-brand-primary transition-all duration-300 group-hover:w-full"
                      />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}

function GeometricDecorations() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 flex items-center justify-center">
      <motion.div
        className="absolute w-[80vw] h-[80vw] max-w-[600px] max-h-[600px] border-[0.5px] border-brand-primary/5 rounded-full"
        animate={{ scale: [1, 1.02, 1], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Floating Crosses */}
      {[
        { top: '15%', left: '15%', delay: 0, duration: 12 },
        { top: '85%', left: '80%', delay: 1, duration: 14 },
      ].map((pos, i) => (
        <motion.div
          key={i}
          className="absolute text-brand-primary/20 font-mono text-2xl select-none"
          style={{ top: pos.top, left: pos.left }}
          animate={{
            rotate: [0, 90, 180, 270, 360],
            y: [0, -10, 0],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: pos.duration, delay: pos.delay, repeat: Infinity, ease: "linear" }}
        >
          +
        </motion.div>
      ))}
    </div>
  );
}

function InputField({ label, placeholder, type = "text", index = 0 }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
      className="relative group"
    >
      <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-primary/40 block mb-2 group-focus-within:text-brand-primary transition-colors">
        {label}
      </label>
      <input
        type={type}
        className="w-full input-editorial bg-transparent"
        placeholder={placeholder}
        required
      />
      <motion.div
        className="absolute bottom-0 left-0 h-[2px] bg-brand-primary w-0 group-focus-within:w-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
      />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-brand-primary/10" />
    </motion.div>
  );
}

function ContactInfo({ icon, label, value, index }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.6 + index * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-start gap-6 group relative p-4 -ml-4"
    >
      <div className="absolute inset-0 bg-brand-primary/[0.02] rounded-xl scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />

      <div className="w-14 h-14 border border-brand-primary/10 flex items-center justify-center rounded-xl group-hover:bg-brand-primary group-hover:text-white transition-all duration-500 shadow-sm bg-white relative z-10 overflow-hidden group-hover:shadow-xl group-hover:shadow-brand-primary/20">
        <motion.span
          className="material-symbols-outlined text-xl"
          whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
          transition={{ duration: 0.5 }}
        >
          {icon}
        </motion.span>
      </div>

      <div className="relative z-10 pt-1">
        <span className="text-[9px] font-bold uppercase tracking-widest text-brand-primary/40 block mb-2 flex items-center gap-3">
          {label}
          <span className="w-0 h-[1px] bg-brand-primary/30 group-hover:w-8 transition-all duration-500 ease-out" />
        </span>
        <span className="text-lg font-serif font-medium relative inline-block group-hover:text-brand-primary transition-colors duration-300">
          {value}
          <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-brand-primary group-hover:w-full transition-all duration-500 delay-100 ease-[cubic-bezier(0.22,1,0.36,1)]" />
        </span>
      </div>
    </motion.div>
  );
}
