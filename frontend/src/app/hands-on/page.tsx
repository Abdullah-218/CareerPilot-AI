"use client";
import { useState, useRef, useEffect, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { Send, Bot, User, Loader2, ArrowLeft, Zap } from "lucide-react";
import { handsOnChat } from "@/lib/api";
import { useStore } from "@/store/useStore";
import ParticleBackground from "@/components/ParticleBackground";

interface Message { role: "user" | "assistant"; content: string; }

type InlinePart = { text: string; bold: boolean };
type Block =
  | { type: "code"; code: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: InlinePart[][] }
  | { type: "paragraph"; parts: InlinePart[] };

function parseInline(text: string): InlinePart[] {
  const parts: InlinePart[] = [];
  const tokens = text.split("**");
  tokens.forEach((t, i) => {
    if (!t) return;
    parts.push({ text: t, bold: i % 2 === 1 });
  });
  return parts;
}

function parseBlocks(content: string): Block[] {
  const blocks: Block[] = [];
  const segments = content.split("```");

  segments.forEach((seg, index) => {
    if (index % 2 === 1) {
      const code = seg.replace(/^\w+\n/, "").trim();
      if (code) blocks.push({ type: "code", code });
      return;
    }

    const lines = seg.split("\n").map((l) => l.trim());
    let listBuffer: InlinePart[][] = [];

    const flushList = () => {
      if (listBuffer.length > 0) {
        blocks.push({ type: "list", items: listBuffer });
        listBuffer = [];
      }
    };

    lines.forEach((line) => {
      if (!line) {
        flushList();
        return;
      }

      const headingMatch = line.match(/^(#{1,3})\s+(.*)$/);
      if (headingMatch) {
        flushList();
        blocks.push({ type: "heading", text: headingMatch[2] });
        return;
      }

      const sectionMatch = line.match(/^([A-Za-z0-9\s]+):$/);
      if (sectionMatch) {
        flushList();
        blocks.push({ type: "heading", text: sectionMatch[1] });
        return;
      }

      const listMatch = line.match(/^(-|\*|\d+\.)\s+(.*)$/);
      if (listMatch) {
        listBuffer.push(parseInline(listMatch[2]));
        return;
      }

      flushList();
      blocks.push({ type: "paragraph", parts: parseInline(line) });
    });

    flushList();
  });

  return blocks;
}

function InlineText({ parts }: { parts: InlinePart[] }) {
  return (
    <>
      {parts.map((p, idx) =>
        p.bold ? <strong key={idx} className="text-white">{p.text}</strong> : <span key={idx}>{p.text}</span>
      )}
    </>
  );
}

function AssistantMessage({ content }: { content: string }) {
  const blocks = parseBlocks(content);

  return (
    <div className="space-y-3">
      {blocks.map((block, idx) => {
        if (block.type === "heading") {
          return (
            <div key={idx} className="text-xs uppercase tracking-wider text-white/50">
              {block.text}
            </div>
          );
        }
        if (block.type === "list") {
          return (
            <ul key={idx} className="space-y-2 pl-4">
              {block.items.map((item, j) => (
                <li key={j} className="text-sm text-white/80 list-disc">
                  <InlineText parts={item} />
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === "code") {
          return (
            <pre key={idx} className="bg-black/40 border border-white/[0.08] rounded-xl p-3 text-xs text-white/80 overflow-x-auto">
              <code>{block.code}</code>
            </pre>
          );
        }
        return (
          <p key={idx} className="text-sm text-white/80 leading-relaxed">
            <InlineText parts={block.parts} />
          </p>
        );
      })}
    </div>
  );
}

function HandsOnContent() {
  const params   = useSearchParams();
  const storeUid = useStore((s) => s.userId);
  const userId   = params.get("uid") || storeUid || "";

  const [messages, setMessages] = useState<Message[]>([]);
  const [input,    setInput]    = useState("");
  const [loading,  setLoading]  = useState(false);
  const [started,  setStarted]  = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function startSession() {
    setStarted(true);
    setLoading(true);
    try {
      const res = await handsOnChat({
        user_id: userId,
        message: "Assign my first hands-on practical task.",
        conversation_history: [],
      });
      setMessages(res.conversation_history as Message[]);
    } catch (e) { console.error(e); }
    setLoading(false);
  }

  async function sendMessage() {
    if (!input.trim() || loading) return;
    const msg = input.trim();
    setInput("");
    setLoading(true);

    // Optimistically add user message
    const history = [...messages];
    setMessages(prev => [...prev, { role: "user", content: msg }]);

    try {
      const res = await handsOnChat({
        user_id: userId,
        message: msg,
        conversation_history: history,
      });
      setMessages(res.conversation_history as Message[]);
    } catch (e) {
      console.error(e);
      setMessages(prev => [...prev, { role: "assistant", content: "Something went wrong. Please try again." }]);
    }
    setLoading(false);
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  }

  return (
    <div className="min-h-screen bg-[#0F1117] bg-grid flex flex-col">
      <ParticleBackground />
      {/* Header */}
      <div className="px-4 sm:px-6 pt-6">
        <div className="max-w-4xl mx-auto glass border border-white/[0.06] rounded-2xl px-6 py-4 flex items-center gap-3">
          <button onClick={() => window.history.back()} className="btn-ghost p-2"><ArrowLeft size={16} /></button>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-glow">
            <Zap size={16} className="text-white" />
          </div>
          <div>
            <h1 className="font-bold">Hands-On AI Mentor</h1>
            <p className="text-white/30 text-xs">Practical task-based learning · Type $ to end session</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 max-w-4xl mx-auto w-full space-y-4">
        {!started && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="glass p-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center mx-auto mb-4 shadow-glow">
              <Bot size={28} className="text-white" />
            </div>
            <h2 className="text-2xl font-black mb-2">Hands-On Mentor</h2>
            <p className="text-white/40 leading-relaxed mb-6">
              Your AI mentor will assign you a real-world task tailored to your target role.
              Follow the steps, ask questions, and complete the task hands-on.
            </p>
            <button onClick={startSession} disabled={loading}
              className="btn-primary inline-flex items-center gap-2 px-8 py-3">
              {loading ? <Loader2 size={16} className="animate-spin" /> : <Zap size={16} />}
              Start Session
            </button>
          </motion.div>
        )}

        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5
                ${msg.role === "user"
                  ? "bg-blue-600"
                  : "bg-gradient-to-br from-violet-500 to-blue-600"}`}>
                {msg.role === "user" ? <User size={14} /> : <Bot size={14} />}
              </div>
              <div className={`max-w-[78%] px-4 py-3 rounded-2xl text-sm leading-relaxed
                ${msg.role === "user"
                  ? "bg-blue-600 text-white rounded-tr-sm"
                  : "glass rounded-tl-sm"}`}>
                {msg.role === "assistant"
                  ? <AssistantMessage content={msg.content} />
                  : msg.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && started && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-blue-600 flex items-center justify-center">
              <Bot size={14} />
            </div>
            <div className="glass px-4 py-3 rounded-2xl rounded-tl-sm">
              <div className="flex gap-1 items-center h-5">
                {[0, 1, 2].map(i => (
                  <motion.div key={i} className="w-1.5 h-1.5 rounded-full bg-white/40"
                    animate={{ y: [-3, 0, -3] }}
                    transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }} />
                ))}
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      {started && (
        <div className="px-4 sm:px-6 pb-6">
          <div className="max-w-4xl mx-auto glass border border-white/[0.06] rounded-2xl px-4 py-4">
            <div className="flex gap-3">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder='Type your response... (Enter to send, Shift+Enter for newline, $ to end)'
              rows={2}
              className="input-field flex-1 resize-none"
            />
            <button onClick={sendMessage} disabled={!input.trim() || loading}
              className="btn-primary px-4 self-end">
              <Send size={16} />
            </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function HandsOnPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#0F1117]">
        <Loader2 size={28} className="animate-spin text-blue-400" />
      </div>
    }>
      <HandsOnContent />
    </Suspense>
  );
}
