import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles, Loader2 } from "lucide-react";
import Markdown from "react-markdown";
import { motion, AnimatePresence } from "motion/react";

interface Message {
  role: "user" | "model";
  parts: [{ text: string }];
}

interface ChatInterfaceProps {
  language: string;
}

export default function ChatInterface({ language }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Reset messages when language changes
  useEffect(() => {
    setMessages([]);
    setInput("");
  }, [language]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: "user", parts: [{ text: input }] };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/tutor/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language,
          message: input,
          history: messages,
        }),
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);

      const aiMessage: Message = { role: "model", parts: [{ text: data.text }] };
      setMessages([...newMessages, aiMessage]);
    } catch (error) {
      console.error("Chat Error:", error);
      const errorMessage: Message = { 
        role: "model", 
        parts: [{ text: "Oops! Something went wrong while talking to the tutor. Please try again." }] 
      };
      setMessages([...newMessages, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 flex-1 overflow-hidden relative">
      <div className="p-6 bg-slate-900/30 border-b border-slate-800 flex items-center justify-between sticky top-0 z-10 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <span className="text-slate-500 font-medium">Learning</span>
          <span className="text-slate-700">/</span>
          <h2 className="text-xl font-bold font-sans text-white">{language} Tutor</h2>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-xs font-medium border border-blue-500/20">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
          AI Mentor Active
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center max-w-md mx-auto space-y-8">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500 blur-3xl opacity-20 animate-pulse" />
              <div className="relative p-6 bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl">
                <Bot className="w-12 h-12 text-blue-500 mx-auto" />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white tracking-tight">Master {language} Today</h3>
              <p className="text-slate-400 mt-2 leading-relaxed">
                Your personal AI coding mentor is ready. Choose a quick lesson or ask any question to begin your session.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3 w-full">
              <button 
                id="suggest-intro"
                onClick={() => { setInput(`What is ${language}?`); handleSend(); }}
                className="text-left px-5 py-4 bg-slate-900 border border-slate-800 rounded-2xl text-sm text-slate-300 hover:border-blue-500/50 hover:bg-slate-800 transition-all flex items-center gap-3 group"
              >
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <span className="flex-1">Introduction to {language}</span>
                <Sparkles className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
              </button>
              <button 
                id="suggest-variables"
                onClick={() => { setInput(`Show me variables in ${language}`); handleSend(); }}
                className="text-left px-5 py-4 bg-slate-900 border border-slate-800 rounded-2xl text-sm text-slate-300 hover:border-blue-500/50 hover:bg-slate-800 transition-all flex items-center gap-3 group"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="flex-1">Understanding Variables & Types</span>
                <Sparkles className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition-colors" />
              </button>
            </div>
          </div>
        )}

        <AnimatePresence initial={false}>
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`flex gap-4 ${m.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-all ${
                m.role === "user" 
                  ? "bg-blue-600 border-blue-500 text-white order-2 shadow-lg shadow-blue-500/20" 
                  : "bg-slate-900 border-slate-800 text-blue-400"
              }`}>
                {m.role === "user" ? <User className="w-6 h-6" /> : <Bot className="w-6 h-6" />}
              </div>
              <div className={`max-w-[85%] rounded-2xl p-5 shadow-xl font-sans leading-relaxed border transition-all ${
                m.role === "user" 
                  ? "bg-blue-600 border-blue-500 text-white rounded-tr-none" 
                  : "bg-slate-900 border-slate-800 text-slate-200 rounded-tl-none"
              }`}>
                <div className={`prose prose-sm max-w-none ${
                    m.role === "user" 
                      ? "prose-invert prose-p:text-white" 
                      : "prose-invert prose-pre:bg-slate-950 prose-pre:border prose-pre:border-slate-800 prose-code:text-blue-300"
                  }`}>
                  <Markdown>{m.parts[0].text}</Markdown>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 text-blue-400 flex items-center justify-center shrink-0">
              <Bot className="w-6 h-6" />
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl rounded-tl-none p-5 shadow-xl flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" />
              </div>
              <span className="text-sm text-slate-500 font-medium tracking-wide">Mentor is typing...</span>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-8 bg-slate-950/80 backdrop-blur-md border-t border-slate-800">
        <form onSubmit={handleSend} className="max-w-4xl mx-auto relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-10 group-focus-within:opacity-30 transition duration-1000" />
          <input
            id="chat-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask about ${language}...`}
            className="relative w-full bg-slate-900 border border-slate-800 rounded-2xl px-6 py-5 pr-16 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all font-sans text-slate-100 placeholder:text-slate-600"
            disabled={isLoading}
          />
          <button
            id="send-button"
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-3 top-3 bottom-3 aspect-square bg-blue-600 text-white rounded-xl flex items-center justify-center hover:bg-blue-500 disabled:opacity-50 disabled:hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/20 hover:scale-105 active:scale-95"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
        <div className="flex items-center justify-center gap-6 mt-4">
          <p className="text-[10px] text-slate-600 uppercase tracking-[0.2em] font-bold">
            Gemini Flash 2.0
          </p>
          <div className="h-4 w-[1px] bg-slate-800" />
          <p className="text-[10px] text-slate-600 uppercase tracking-[0.2em] font-bold">
            Realtime AI Tutor
          </p>
        </div>
      </div>
    </div>
  );
}
