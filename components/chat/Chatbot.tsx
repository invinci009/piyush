"use client";

import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Loader2, Sparkles } from "lucide-react";
import { PIYUSH_INFO } from "@/lib/constants";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: `Hello! I'm Piyush's AI Assistant. Ask me anything about his research papers on AI in Healthcare & Cyber Defence, technical projects, or academic profile at NIST University!`,
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const quickQuestions = [
    "What research has Piyush published?",
    "What is Piyush's tech stack?",
    "Tell me about Piyush's roll number & university",
    "How can I contact Piyush?",
  ];

  const handleSend = async (queryText?: string) => {
    const textToSend = queryText || input.trim();
    if (!textToSend || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: textToSend,
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!queryText) setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMessage] }),
      });

      const data = await response.json();
      const reply = data.response || "I am currently running in local mode. Piyush is a B.Tech CSE student at NIST University (Roll No 202456270), specializing in Artificial Intelligence research & software development!";

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: reply,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          role: "assistant",
          content: `Piyush Chaudhary is a B.Tech CSE student at NIST University (Roll No. ${PIYUSH_INFO.rollNo}). He co-authored research papers on 'AI in Healthcare' and 'AI in Defence & Cyber Security' under Prof. Minakhi Dash.`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 p-4 rounded-full bg-[var(--accent-500)] text-[#050508] shadow-[var(--glow-md)] hover:shadow-[var(--glow-lg)] hover:scale-110 transition-all duration-300 z-50 flex items-center justify-center"
          aria-label="Open AI Assistant"
        >
          <MessageSquare size={24} />
        </button>
      )}

      {/* Chat Window Drawer */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-[360px] sm:w-[420px] h-[520px] max-h-[85vh] bg-[var(--bg-surface)] border border-[var(--bg-border)] rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden font-body animate-in fade-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-[var(--bg-border)] bg-[var(--bg-elevated)]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[var(--accent-500)]/10 flex items-center justify-center border border-[var(--accent-500)]/30">
                <Sparkles size={16} className="text-[var(--accent-500)]" />
              </div>
              <div>
                <h3 className="font-display font-bold text-[var(--text-primary)] text-sm">
                  Piyush's AI Assistant
                </h3>
                <p className="text-[10px] text-[var(--accent-500)] font-mono flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-500)] animate-pulse" /> Online // PIYUSH_AI v2
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-primary)] transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 font-body text-xs sm:text-sm scrollbar-thin scrollbar-thumb-[var(--bg-border)]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl ${
                    msg.role === "user"
                      ? "bg-[var(--accent-500)] text-[#050508] rounded-br-none font-medium"
                      : "bg-[#080a14] border border-[var(--bg-border)] text-[var(--text-primary)] rounded-bl-none leading-relaxed"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-[#080a14] border border-[var(--bg-border)] p-3 rounded-2xl rounded-bl-none flex items-center gap-2">
                  <Loader2 size={16} className="text-[var(--accent-500)] animate-spin" />
                  <span className="text-xs text-[var(--text-secondary)] font-mono">Piyush AI is generating response...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions Pills */}
          <div className="px-4 py-2 bg-[var(--bg-primary)]/50 border-t border-[var(--bg-border)] flex items-center gap-2 overflow-x-auto scrollbar-none">
            {quickQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="whitespace-nowrap font-mono text-[10px] px-2.5 py-1 bg-[var(--bg-elevated)] text-[var(--accent-cyan)] border border-[var(--bg-border)] rounded-full hover:border-[var(--accent-cyan)] transition-colors flex-shrink-0"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <div className="p-3 border-t border-[var(--bg-border)] bg-[var(--bg-primary)]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Piyush's projects or skills..."
                className="flex-1 bg-[var(--bg-surface)] border border-[var(--bg-border)] rounded-full px-4 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent-500)]"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="p-2 rounded-full bg-[var(--accent-500)] text-[#050508] disabled:opacity-50 transition-all flex-shrink-0"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
