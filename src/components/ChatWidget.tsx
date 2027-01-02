import { useState, useRef, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { useTranslation } from 'react-i18next';
import { trackEvent } from '../lib/analytics';

export default function ChatWidget() {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    { role: 'assistant', content: t('chat.greeting') }
  ]);
  const [input, setInput] = useState('');
  const [isWaiting, setIsWaiting] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestions = [
    t('chat.suggestions.0'),
    t('chat.suggestions.1'),
    t('chat.suggestions.2'),
    t('chat.suggestions.3')
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isWaiting]);

  /** Written replies: used for the suggested questions, and whenever the assistant is unavailable. */
  const writtenReply = (text: string) => {
    const lower = text.toLowerCase();
    // First match wins.
    const topics: Array<[string, RegExp]> = [
      ['auto', /automat|أتمت/],
      ['seo', /\bseo\b|\baeo\b|\bgeo\b|\bia\b|\bai\b|google|chatgpt|جوجل|ذكاء/],
      ['time', /how long|when|time|délai|quand|combien de temps|مدة|متى|آجال/],
      ['pricing', /price|cost|how much|prix|tarif|combien|coût|سعر|أسعار|(^|\s)كم\s|تكلف/],
      ['start', /start|begin|démarr|commenc|أبدأ|البدء/],
      ['services', /service|offer|propos|خدم/],
    ];
    return t(`chat.replies.${topics.find(([, words]) => words.test(lower))?.[0] ?? 'default'}`);
  };

  const askAssistant = async (conversation: typeof messages) => {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // The greeting is ours, not part of the conversation.
      body: JSON.stringify({ lang: i18n.language, messages: conversation.slice(1).slice(-8) }),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) throw new Error(`Chat replied ${res.status}`);
    const { reply } = await res.json();
    if (typeof reply !== 'string' || !reply) throw new Error('Chat sent no reply');
    return reply;
  };

  const handleSend = async (text: string) => {
    if (!text.trim() || isWaiting) return;

    const newMessages = [...messages, { role: 'user' as const, content: text }];
    setMessages(newMessages);
    setInput('');
    trackEvent('chat_message', { length: text.trim().length });

    let reply: string;
    if (suggestions.includes(text)) {
      reply = writtenReply(text);
    } else {
      setIsWaiting(true);
      reply = await askAssistant(newMessages).catch(() => writtenReply(text));
      setIsWaiting(false);
    }
    setMessages([...newMessages, { role: 'assistant' as const, content: reply }]);
  };

  return (
    <div className="fixed bottom-6 end-6 md:bottom-8 md:end-8 z-[200]">
      <AnimatePresence>
        {isOpen && (
          <m.div
            initial={{ opacity: 0, y: 16, scale: 0.94, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-20 end-0 w-[340px] md:w-[390px] h-[520px] bg-brand-surface card-elevation-md flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-brand-ink p-5 text-white flex justify-between items-center border-b border-brand-ink relative overflow-hidden paper-ink-grain">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-brand-accent rounded-full p-0.5 flex items-center justify-center shrink-0 border border-brand-ink">
                  <img
                    src="/manga/logo-small.webp"
                    alt=""
                    width={288}
                    height={288}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-accent text-xs font-semibold uppercase tracking-[0.14em] text-white leading-tight">
                    {t('chat.title')}
                  </p>
                  <p className="font-accent text-xs text-white/70 tracking-wider flex items-center gap-1.5 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-brand-accent inline-block" />
                    {t('chat.status')}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label={t('chat.closeLabel')}
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-brand-accent transition-colors p-1 focus-visible:outline-brand-accent"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            {/* Messages */}
            <div role="log" aria-busy={isWaiting} className="flex-grow overflow-y-auto p-5 space-y-4 bg-brand-bg">
              {messages.map((message, i) => (
                <m.div
                  key={i}
                  initial={{ opacity: 0, x: message.role === 'assistant' ? -8 : 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${message.role === 'assistant' ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    dir="auto"
                    className={`max-w-[82%] break-words whitespace-pre-line p-3.5 text-sm leading-relaxed font-sans ${
                      message.role === 'assistant'
                        ? 'bg-brand-surface border border-brand-ink/12 text-brand-ink'
                        : 'bg-brand-ink text-white'
                    }`}
                  >
                    {message.content}
                  </div>
                </m.div>
              ))}
              {isWaiting && (
                <div aria-hidden="true" className="flex justify-start">
                  <div className="p-3.5 bg-brand-surface border border-brand-ink/12 flex gap-1.5">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-brand-ink motion-safe:animate-pulse"
                        style={{ animationDelay: `${i * 200}ms` }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions */}
            {messages.length === 1 && (
              <div className="px-4 py-3 flex flex-wrap gap-2 bg-brand-surface border-t border-brand-ink/10">
                {suggestions.map((s) => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => handleSend(s)}
                    className="font-accent text-xs font-medium px-3 py-1.5 border border-brand-ink/15 bg-brand-surface text-brand-ink hover:bg-brand-accent hover:text-brand-ink hover:border-brand-ink transition-colors text-start"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form
              className="p-3.5 bg-brand-surface border-t border-brand-ink/12 flex gap-2 items-center"
              onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={500}
                aria-label={t('chat.placeholder')}
                placeholder={t('chat.placeholder')}
                className="flex-grow bg-transparent border-none text-sm py-2 px-1 font-sans text-brand-ink placeholder:text-brand-secondary/60"
              />
              <button
                type="submit"
                aria-label={t('chat.sendLabel')}
                disabled={isWaiting}
                className="disabled:opacity-50 w-10 h-10 bg-brand-accent text-brand-ink border border-brand-ink flex items-center justify-center hover:bg-[#D9FF4D] transition-colors shrink-0"
              >
                <span className="material-symbols-outlined text-base">send</span>
              </button>
            </form>
          </m.div>
        )}
      </AnimatePresence>

      <m.button
        type="button"
        aria-label={isOpen ? t('chat.closeLabel') : t('chat.openLabel')}
        onClick={() => {
          const next = !isOpen;
          setIsOpen(next);
          if (next) trackEvent('chat_open');
        }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="w-14 h-14 bg-brand-ink text-brand-accent flex items-center justify-center border-2 border-brand-bg shadow-[4px_4px_0px_#111111] hover:bg-brand-accent hover:text-brand-ink transition-colors duration-200 focus-visible:outline-brand-accent"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <m.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              className="material-symbols-outlined text-2xl"
            >
              close
            </m.span>
          ) : (
            <m.span
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              className="material-symbols-outlined text-2xl"
            >
              chat_bubble
            </m.span>
          )}
        </AnimatePresence>
      </m.button>
    </div>
  );
}
