import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const SUGGESTIONS = [
    "What services do you offer?",
    "How much does a website cost?",
    "Tell me about branding.",
    "How do I start a project?"
];

export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
        { role: 'assistant', content: "Hello! I'm Bun, your digital growth assistant. How can we help your business scale today?" }
    ]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = (text: string) => {
        if (!text.trim()) return;

        const newMessages = [...messages, { role: 'user' as const, content: text }];
        setMessages(newMessages);
        setInput('');

        // Mock response logic
        setTimeout(() => {
            let reply = "That's a great question. Our team specializes in exactly that! Would you like to schedule a briefing to discuss the details?";
            if (text.toLowerCase().includes('service')) reply = "We offer Social Media Management, Branding, Website Creation, and Advanced AI Systems. Which one interests you most?";
            if (text.toLowerCase().includes('cost') || text.toLowerCase().includes('price')) reply = "Our pricing is tailored to your scale. Check our Pricing page for standard tiers, or I can help you request a custom quote right here.";

            setMessages([...newMessages, { role: 'assistant' as const, content: reply }]);
        }, 1000);
    };

    return (
        <div className="fixed bottom-8 right-8 z-[200]">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9, transformOrigin: 'bottom right' }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        className="absolute bottom-20 right-0 w-[350px] md:w-[400px] h-[550px] bg-white border border-brand-primary shadow-2xl flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-brand-primary p-6 text-white flex justify-between items-center relative">
                            <div className="bg-diagonal-stripe absolute inset-0 opacity-10" />
                            <div className="relative z-10 flex items-center gap-3">
                                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                                    <span className="material-symbols-outlined text-brand-primary text-xl">smart_toy</span>
                                </div>
                                <div>
                                    <h4 className="font-serif text-lg leading-tight uppercase tracking-widest text-[10px] font-bold">Bun Assistant</h4>
                                    <p className="text-[9px] opacity-60 tracking-wider">ONLINE & READY</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="relative z-10 hover:rotate-90 transition-transform duration-300"
                            >
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-grow overflow-y-auto p-6 space-y-6 bg-brand-paper/30">
                            <div className="absolute inset-0 bg-grid-subtle opacity-5 pointer-events-none" />
                            {messages.map((m, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: m.role === 'assistant' ? -10 : 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className={`flex ${m.role === 'assistant' ? 'justify-start' : 'justify-end'}`}
                                >
                                    <div className={`max-w-[80%] p-4 text-sm leading-relaxed ${m.role === 'assistant'
                                        ? 'bg-white border border-brand-primary/10 text-brand-primary rounded-tr-xl rounded-br-xl rounded-bl-xl'
                                        : 'bg-brand-primary text-white rounded-tl-xl rounded-bl-xl rounded-br-xl'
                                        }`}>
                                        {m.content}
                                    </div>
                                </motion.div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Suggestions */}
                        {messages.length === 1 && (
                            <div className="px-6 py-4 flex flex-wrap gap-2 bg-white border-t border-brand-primary/5">
                                {SUGGESTIONS.map(s => (
                                    <button
                                        key={s}
                                        onClick={() => handleSend(s)}
                                        className="text-[10px] font-bold uppercase tracking-widest px-3 py-2 border border-brand-primary/10 hover:bg-brand-primary hover:text-white transition-all rounded-full"
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Input */}
                        <form
                            className="p-4 bg-white border-t border-brand-primary/10 flex gap-2 items-center"
                            onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
                        >
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="Type your message..."
                                className="flex-grow bg-transparent border-none focus:ring-0 text-sm py-2"
                            />
                            <button
                                type="submit"
                                className="w-10 h-10 border border-brand-primary flex items-center justify-center hover:bg-brand-primary hover:text-white transition-all rounded-full"
                            >
                                <span className="material-symbols-outlined text-sm">send</span>
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-16 h-16 bg-brand-primary text-white flex items-center justify-center shadow-2xl border border-white/20 group relative overflow-hidden"
            >
                <div className="absolute inset-0 bg-diagonal-stripe opacity-10 group-hover:rotate-45 transition-transform duration-1000" />
                <AnimatePresence mode="wait">
                    {isOpen ? (
                        <motion.span
                            key="close"
                            initial={{ rotate: -90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                            className="material-symbols-outlined text-2xl relative z-10"
                        >
                            close
                        </motion.span>
                    ) : (
                        <motion.span
                            key="chat"
                            initial={{ rotate: 90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: -90, opacity: 0 }}
                            className="material-symbols-outlined text-3xl relative z-10"
                        >
                            chat_bubble
                        </motion.span>
                    )}
                </AnimatePresence>
            </motion.button>
        </div>
    );
}
