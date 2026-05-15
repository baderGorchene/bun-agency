import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Services() {
  const { t } = useTranslation();

  const services = [
    {
      icon: "smartphone",
      title: t('services.arr.0.title'),
      desc: t('services.arr.0.desc'),
      features: [
        t('services.arr.0.f0'),
        t('services.arr.0.f1'),
        t('services.arr.0.f2'),
        t('services.arr.0.f3')
      ]
    },
    {
      icon: "palette",
      title: t('services.arr.1.title'),
      desc: t('services.arr.1.desc'),
      features: [
        t('services.arr.1.f0'),
        t('services.arr.1.f1'),
        t('services.arr.1.f2'),
        t('services.arr.1.f3')
      ]
    },
    {
      icon: "campaign",
      title: t('services.arr.2.title'),
      desc: t('services.arr.2.desc'),
      features: [
        t('services.arr.2.f0'),
        t('services.arr.2.f1'),
        t('services.arr.2.f2'),
        t('services.arr.2.f3')
      ]
    },
    {
      icon: "computer",
      title: t('services.arr.3.title'),
      desc: t('services.arr.3.desc'),
      features: [
        t('services.arr.3.f0'),
        t('services.arr.3.f1'),
        t('services.arr.3.f2'),
        t('services.arr.3.f3')
      ]
    },
    {
      icon: "search",
      title: t('services.arr.4.title'),
      desc: t('services.arr.4.desc'),
      features: [
        t('services.arr.4.f0'),
        t('services.arr.4.f1'),
        t('services.arr.4.f2'),
        t('services.arr.4.f3')
      ]
    },
    {
      icon: "smart_toy",
      title: t('services.arr.5.title'),
      desc: t('services.arr.5.desc'),
      features: [
        t('services.arr.5.f0'),
        t('services.arr.5.f1'),
        t('services.arr.5.f2'),
        t('services.arr.5.f3')
      ]
    }
  ];

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-[150vh] bg-grid-subtle opacity-10 pointer-events-none z-0" />
      <ServicesBackground />
      
      <div className="max-w-7xl mx-auto px-6 py-32 md:py-48 md:px-12 relative z-10">
        <section className="mb-32 relative">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-brand-primary/40 block mb-6">{t('services.label')}</span>
            <h1 className="text-6xl md:text-[8rem] font-serif text-brand-primary mb-12 leading-none tracking-tighter">
              {t('services.title1')} <br />
              {t('services.title2')}
            </h1>
          </motion.div>
          <p className="text-xl md:text-3xl text-brand-secondary max-w-3xl border-l-2 border-brand-primary pl-8 py-2 font-medium leading-relaxed">
            {t('services.desc')}
          </p>
          
          <div className="absolute -top-12 -right-12 w-64 h-64 border border-brand-primary/5 rounded-full pointer-events-none" />
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 bg-brand-primary/10 border border-brand-primary/10 mb-48">
          {services.map((s, i) => (
            <motion.article 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-12 flex flex-col justify-between hover:bg-brand-paper transition-all duration-500 group cursor-pointer"
            >
              <div>
                <div className="flex justify-between items-start mb-16">
                  <span className="material-symbols-outlined text-5xl group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                    {s.icon}
                  </span>
                  <span className="text-[10px] font-bold tracking-[0.2em] opacity-20">0{i + 1}</span>
                </div>
                <h2 className="text-3xl mb-6 font-medium">{s.title}</h2>
                <p className="text-brand-secondary mb-12 text-sm leading-relaxed">{s.desc}</p>
              </div>
              <ul className="space-y-4 border-t border-brand-primary/10 pt-8">
                {s.features.map((f, fi) => (
                  <li key={fi} className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-widest text-brand-primary/60">
                    <span className="w-1 h-1 bg-brand-primary/40 rotate-45" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <section className="text-center py-48 relative overflow-hidden bg-brand-primary text-white">
          <div className="absolute inset-0 bg-diagonal-stripe opacity-20" />
          <motion.div 
            className="relative z-10"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-8xl mb-12 font-serif">{t('services.cta_title1')} <br /> {t('services.cta_title2')}</h2>
            <p className="text-white/60 max-w-xl mx-auto mb-16 text-lg">
              {t('services.cta_desc')}
            </p>
            <Link to="/contact" className="inline-block px-16 py-6 bg-white text-brand-primary font-bold uppercase tracking-[0.3em] text-xs hover:bg-[#f4f2e5] transition-all scale-100 active:scale-95">
              {t('services.cta_btn')}
            </Link>
          </motion.div>
        </section>
      </div>
    </div>
  );
}

function ServicesBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 flex items-center justify-center">
      <motion.div 
        className="absolute w-[80vw] h-[80vw] max-w-[600px] max-h-[600px] border-[0.5px] border-brand-primary/5 border-dashed"
        animate={{ rotate: 360, opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Abstract floating paths */}
      <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" viewBox="0 0 100 100">
        <motion.path 
          d="M 0,20 Q 50,80 100,20" 
          fill="transparent" 
          stroke="var(--color-brand-primary)" 
          strokeWidth="0.2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1, 0], opacity: [0, 0.5, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
      </svg>
    </div>
  );
}
