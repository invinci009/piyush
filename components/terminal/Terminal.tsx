"use client";

import { useState, useRef, useEffect } from "react";
import { PIYUSH_INFO, PROJECTS, SKILL_CATEGORIES } from "@/lib/constants";
import { Terminal as TerminalIcon, Sparkles } from "lucide-react";

type TerminalOutput = {
  id: string;
  type: "command" | "result" | "error" | "system";
  content: React.ReactNode;
};

type ChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

export function Terminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<TerminalOutput[]>([
    {
      id: "init-1",
      type: "result",
      content: (
        <div className="space-y-1 text-xs sm:text-sm font-mono">
          <div className="text-[var(--accent-500)] font-bold">
            PIYUSH_OS v2.0 (x86_64-nist-linux-gnu)
          </div>
          <div className="text-[var(--text-secondary)]">
            Type <span className="text-[var(--accent-cyan)] font-bold">help</span> for commands, <span className="text-[var(--accent-500)] font-bold">nickname</span> or <span className="text-[var(--accent-cyan)] font-bold">munni</span> for nickname, or <span className="text-white font-bold">aicall</span> for AI mode.
          </div>
        </div>
      ),
    },
  ]);

  const [isAiMode, setIsAiMode] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiMessages, setAiMessages] = useState<ChatMessage[]>([]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleTerminalClick = () => {
    inputRef.current?.focus();
  };

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history, isAiLoading]);

  const processCommand = async (cmd: string) => {
    const trimmedCmd = cmd.trim();
    if (!trimmedCmd) return;

    setCommandHistory((prev) => [...prev, trimmedCmd]);
    setHistoryIndex(-1);

    const baseCmd = trimmedCmd.split(" ").filter(Boolean)[0]?.toLowerCase();

    const promptPrefix = isAiMode ? (
      <span className="text-[var(--accent-cyan)]">piyush-ai@chat:~$ <span className="text-[var(--text-primary)]">{trimmedCmd}</span></span>
    ) : (
      <span className="text-[var(--accent-500)]">piyush@nist-cse:~$ <span className="text-[var(--text-primary)]">{trimmedCmd}</span></span>
    );

    const newHistory: TerminalOutput[] = [
      ...history,
      {
        id: Date.now().toString() + "-cmd",
        type: "command",
        content: promptPrefix,
      },
    ];

    setHistory(newHistory);

    if (isAiMode) {
      if (trimmedCmd.toLowerCase() === "exitai") {
        setIsAiMode(false);
        setAiMessages([]);
        setHistory((prev) => [
          ...prev,
          {
            id: Date.now().toString(),
            type: "system",
            content: <span className="text-[var(--accent-500)]">[SYSTEM] Exited AI Chat Mode. Back to standard PIYUSH_OS shell.</span>,
          },
        ]);
        return;
      }

      setIsAiLoading(true);
      const userMessage: ChatMessage = { role: "user", content: trimmedCmd };
      const updatedMessages = [...aiMessages, userMessage];
      setAiMessages(updatedMessages);

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: updatedMessages }),
        });

        const data = await response.json();
        const aiResponse = data.response || "No response received.";

        setAiMessages((prev) => [...prev, { role: "assistant", content: aiResponse }]);

        setHistory((prev) => [
          ...prev,
          {
            id: Date.now().toString() + "-res",
            type: "result",
            content: (
              <div className="text-[var(--text-primary)] bg-[var(--bg-elevated)]/50 p-3 rounded border border-[var(--bg-border)] my-1 leading-relaxed">
                <span className="text-[var(--accent-cyan)] font-bold">PIYUSH_AI: </span>
                {aiResponse}
              </div>
            ),
          },
        ]);
      } catch (err) {
        setHistory((prev) => [
          ...prev,
          {
            id: Date.now().toString() + "-err",
            type: "error",
            content: <span className="text-[var(--error)]">Failed to connect to AI engine.</span>,
          },
        ]);
      } finally {
        setIsAiLoading(false);
      }
      return;
    }

    let resultNode: React.ReactNode = null;

    switch (baseCmd) {
      case "nickname":
      case "pannnnniiiii":
      case "munni":
      case "panni":
        resultNode = (
          <div className="text-xs sm:text-sm font-mono text-[var(--accent-500)] font-bold my-1 p-2 bg-[var(--bg-elevated)] border border-[var(--accent-500)]/30 rounded inline-block">
            nickname : Pannnnniiiii / Munni
          </div>
        );
        break;

      case "help":
        resultNode = (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono my-2 text-[var(--text-secondary)]">
            <div><span className="text-[var(--accent-500)] font-bold">nickname</span> / <span className="text-[var(--accent-cyan)] font-bold">munni</span> - Display nicknames</div>
            <div><span className="text-[var(--accent-500)] font-bold">about</span> - Background & profile</div>
            <div><span className="text-[var(--accent-500)] font-bold">internship</span> - ISHP Full Stack Internship (9.10/10)</div>
            <div><span className="text-[var(--accent-500)] font-bold">projects</span> - Suvidha Travels & Alba Banquet Hall</div>
            <div><span className="text-[var(--accent-500)] font-bold">skills</span> - Python, Java, React, Next.js, Docker</div>
            <div><span className="text-[var(--accent-500)] font-bold">education</span> - NIST University & Jesus & Mary Academy</div>
            <div><span className="text-[var(--accent-500)] font-bold">contact</span> - Phone (+91 70611 52392), Email, GitHub</div>
            <div><span className="text-[var(--accent-500)] font-bold">cat resume.txt</span> - Output complete resume text</div>
            <div><span className="text-[var(--accent-500)] font-bold">aicall</span> - Enter interactive AI chat mode</div>
            <div><span className="text-[var(--accent-500)] font-bold">clear</span> - Clear terminal output</div>
          </div>
        );
        break;

      case "about":
        resultNode = (
          <div className="space-y-1 text-xs sm:text-sm font-mono text-[var(--text-primary)] my-2">
            <p><span className="text-[var(--accent-cyan)]">Name:</span> {PIYUSH_INFO.name}</p>
            <p><span className="text-[var(--accent-cyan)]">Role:</span> {PIYUSH_INFO.title}</p>
            <p><span className="text-[var(--accent-cyan)]">Education:</span> B.Tech CSE (2024–2028), NIST University</p>
            <p><span className="text-[var(--accent-cyan)]">Schooling:</span> Jesus & Mary Academy, Darbhanga, Bihar (Class 12 CBSE, 2024)</p>
            <p className="text-[var(--text-secondary)] mt-2 leading-relaxed">{PIYUSH_INFO.summary}</p>
          </div>
        );
        break;

      case "internship":
        resultNode = (
          <div className="p-3 bg-[var(--bg-elevated)] border border-[var(--accent-500)]/30 rounded text-xs font-mono my-2 space-y-1">
            <div className="text-[var(--accent-500)] font-bold">Full Stack Development Intern — ISHP Strategic Business Ventures Pvt. Ltd.</div>
            <div className="text-[var(--accent-cyan)]">Location: Jamshedpur, Jharkhand | Duration: Jun 2026 – Jul 2026</div>
            <div className="text-[var(--text-primary)] mt-1">• Completed an on-site Full Stack Development internship, scoring <strong className="text-[var(--accent-500)]">9.10/10 with Distinction</strong>.</div>
            <div className="text-[var(--text-secondary)]">• Gained hands-on exposure to full-stack development workflows, database systems, and cloud deployments.</div>
          </div>
        );
        break;

      case "projects":
        resultNode = (
          <div className="space-y-2 text-xs font-mono my-2">
            {PROJECTS.map((p, idx) => (
              <div key={p.id} className="text-[var(--text-primary)] p-2 bg-[var(--bg-elevated)] rounded border border-[var(--bg-border)]">
                <span className="text-[var(--accent-500)] font-bold">[{idx + 1}] {p.title}</span>
                <div className="text-[var(--text-secondary)] text-[11px] mt-0.5">{p.description}</div>
                <div className="text-[var(--accent-cyan)] text-[10px] mt-1">Stack: {p.tags.join(", ")}</div>
              </div>
            ))}
          </div>
        );
        break;

      case "skills":
        resultNode = (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono my-2">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.title} className="p-2 bg-[var(--bg-elevated)] rounded border border-[var(--bg-border)]">
                <div className="text-[var(--accent-cyan)] font-bold mb-1">{cat.title}:</div>
                <div className="text-[var(--text-secondary)]">{cat.skills.map((s) => s.name).join(", ")}</div>
              </div>
            ))}
          </div>
        );
        break;

      case "education":
        resultNode = (
          <div className="text-xs sm:text-sm font-mono text-[var(--text-primary)] space-y-2 my-2">
            <div className="p-2 bg-[var(--bg-elevated)] rounded border border-[var(--bg-border)]">
              <div className="text-[var(--accent-500)] font-bold">1. B.Tech in Computer Science & Engineering (2024 – 2028)</div>
              <div>NIST University, Berhampur, Odisha</div>
              <div className="text-[var(--text-secondary)] text-xs mt-1">Coursework: Data Structures & Algorithms, OOP, DBMS, Computer Networks, Software Engineering</div>
            </div>
            <div className="p-2 bg-[var(--bg-elevated)] rounded border border-[var(--bg-border)]">
              <div className="text-[var(--accent-cyan)] font-bold">2. Class 12 Senior Secondary (CBSE 2024)</div>
              <div>Jesus & Mary Academy, Darbhanga, Bihar</div>
            </div>
          </div>
        );
        break;

      case "contact":
        resultNode = (
          <div className="text-xs sm:text-sm font-mono space-y-1 my-2 text-[var(--text-primary)]">
            <p><span className="text-[var(--accent-cyan)]">Phone:</span> {PIYUSH_INFO.phone}</p>
            <p><span className="text-[var(--accent-cyan)]">Email:</span> {PIYUSH_INFO.email}</p>
            <p><span className="text-[var(--accent-cyan)]">GitHub:</span> {PIYUSH_INFO.github}</p>
            <p><span className="text-[var(--accent-cyan)]">LinkedIn:</span> {PIYUSH_INFO.linkedin}</p>
          </div>
        );
        break;

      case "cat":
        if (trimmedCmd.toLowerCase().includes("resume.txt")) {
          resultNode = (
            <div className="p-3 bg-[#0a0d18] border border-[var(--accent-500)]/40 text-xs font-mono leading-relaxed space-y-2 rounded my-2">
              <div className="text-[var(--accent-500)] font-bold text-center">================= RESUME SUMMARY: PIYUSH CHAUDHARY =================</div>
              <div><span className="text-[var(--accent-cyan)]">NAME:</span> Piyush Chaudhary</div>
              <div><span className="text-[var(--accent-cyan)]">PHONE:</span> +91 70611 52392 | <span className="text-[var(--accent-cyan)]">EMAIL:</span> piyushchy2@gmail.com</div>
              <div><span className="text-[var(--accent-cyan)]">DEGREE:</span> B.Tech CSE, NIST University, Berhampur (2024 - 2028)</div>
              <div><span className="text-[var(--accent-cyan)]">SCHOOLING:</span> Class 12 (CBSE 2024), Jesus & Mary Academy, Darbhanga, Bihar</div>
              <div><span className="text-[var(--accent-cyan)]">INTERNSHIP:</span> Full Stack Intern @ ISHP Strategic Business Ventures (Grade: 9.10/10 Distinction)</div>
              <div><span className="text-[var(--accent-cyan)]">SKILLS:</span> Python, Java, C, JavaScript, HTML/CSS, React, Next.js 14, Prisma, MySQL, SQLite, Docker, Git, Vercel</div>
              <div><span className="text-[var(--accent-cyan)]">PROJECTS:</span> Suvidha Travels (suvidhatravels.vercel.app), Alba Banquet Hall (Next.js 14 + Prisma)</div>
              <div><span className="text-[var(--accent-cyan)]">LANGUAGES:</span> Hindi, English, Maithili</div>
              <div className="text-[var(--accent-500)] text-center">===================================================================</div>
            </div>
          );
        } else {
          resultNode = <span className="text-[var(--error)]">cat: file not found. Try: cat resume.txt</span>;
        }
        break;

      case "aicall":
        setIsAiMode(true);
        resultNode = (
          <div className="text-xs font-mono text-[var(--accent-cyan)] my-1">
            [AI MODE ACTIVATED] Connected to Piyush's AI Assistant. Ask any question! (Type <span className="text-white font-bold">exitai</span> to return to shell).
          </div>
        );
        break;

      case "clear":
        setHistory([]);
        return;

      default:
        resultNode = (
          <div className="text-xs font-mono text-[var(--error)] my-1">
            Command not recognized: '{trimmedCmd}'. Type <span className="text-white font-bold">help</span> or <span className="text-white font-bold">nickname</span> / <span className="text-white font-bold">munni</span>.
          </div>
        );
    }

    setHistory((prev) => [
      ...prev,
      {
        id: Date.now().toString() + "-res",
        type: "result",
        content: resultNode,
      },
    ]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      processCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIndex = historyIndex + 1;
        if (nextIndex < commandHistory.length) {
          setHistoryIndex(nextIndex);
          setInput(commandHistory[commandHistory.length - 1 - nextIndex]);
        }
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInput(commandHistory[commandHistory.length - 1 - nextIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput("");
      }
    }
  };

  return (
    <div
      onClick={handleTerminalClick}
      className="w-full max-w-4xl mx-auto rounded-xl overflow-hidden bg-[#070913] border border-[var(--bg-border)] shadow-2xl font-mono text-sm cursor-text"
    >
      {/* Terminal Header Bar */}
      <div className="px-4 py-3 bg-[#0d0f1f] border-b border-[var(--bg-border)] flex items-center justify-between select-none">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
          <span className="ml-2 text-xs text-[var(--text-secondary)] font-mono flex items-center gap-1.5">
            <TerminalIcon size={14} className="text-[var(--accent-500)]" />
            {isAiMode ? "piyush-ai@chat: ~" : "piyush@nist-cse: ~"}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {isAiMode && (
            <button
              onClick={() => {
                setIsAiMode(false);
                setAiMessages([]);
              }}
              className="text-[10px] px-2 py-0.5 rounded bg-[var(--accent-cyan)]/20 text-[var(--accent-cyan)] hover:bg-[var(--accent-cyan)]/30 transition-colors"
            >
              EXIT AI MODE
            </button>
          )}
          <span className="text-[10px] text-[var(--accent-500)] font-mono px-2 py-0.5 rounded bg-[var(--accent-500)]/10 border border-[var(--accent-500)]/20">
            ONLINE
          </span>
        </div>
      </div>

      {/* Terminal Output */}
      <div
        ref={containerRef}
        className="p-4 sm:p-6 h-[380px] overflow-y-auto space-y-3 font-mono text-xs sm:text-sm scrollbar-thin scrollbar-thumb-[var(--bg-border)]"
      >
        {history.map((item) => (
          <div key={item.id}>{item.content}</div>
        ))}

        {isAiLoading && (
          <div className="flex items-center gap-2 text-xs text-[var(--accent-cyan)] animate-pulse">
            <Sparkles size={14} className="animate-spin" /> PIYUSH_AI is thinking...
          </div>
        )}

        <div className="flex items-center gap-2 pt-1">
          {isAiMode ? (
            <span className="text-[var(--accent-cyan)] font-bold whitespace-nowrap">piyush-ai@chat:~$</span>
          ) : (
            <span className="text-[var(--accent-500)] font-bold whitespace-nowrap">piyush@nist-cse:~$</span>
          )}
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent border-none outline-none text-[var(--text-primary)] font-mono text-xs sm:text-sm caret-[var(--accent-500)]"
            autoFocus
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
}
