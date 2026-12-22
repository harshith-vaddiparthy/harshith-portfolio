import React, { useState } from 'react';
import { 
  TerminalWindow, 
  PaperPlaneRight, 
  Sparkle, 
  ArrowClockwise,
  Check,
  Cpu
} from '@phosphor-icons/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface PreSetQuestion {
  label: string;
  query: string;
  answer: string;
}

const PRESETS: PreSetQuestion[] = [
  {
    label: "AI consulting & products",
    query: "What do you work on?",
    answer: PORTFOLIO_DATA.personal.bio
  },
  {
    label: "AI Browser Security",
    query: "How do you solve prompt injection in autonomous browser agents like Comet?",
    answer: "In my VentureBeat security research, I demonstrated that an agent must never execute local browser actions or credentials inside the same reasoning thread that ingests untrusted DOMs. The required pattern is a strict Tainted Input Boundary: raw HTML is parsed by an air-gapped, zero-tool reader model into structured JSON entities, and actions are validated against a strict schema and deterministic policy gatekeeper before execution."
  },
  {
    label: "Outskill Cohorts",
    query: "What is covered in your applied AI cohorts and masterclasses at Outskill?",
    answer: "I teach people to build and check AI workflows at Outskill. In one exercise, learners compare a proposed refund with an order, a customer message and a policy before writing a reply."
  },
  {
    label: "Startup Track Record & Exits",
    query: "What was the story with your previous startup ARTIFIN?",
    answer: "I founded ARTIFIN.ai, a conversational financial analysis platform. We built a way to ask questions about filings and earnings calls. The company was acquired."
  },
  {
    label: "Workshops & speaking",
    query: "Can you lead an executive workshop at our offsite?",
    answer: PORTFOLIO_DATA.personal.availability + " Send the city, country, preferred dates, group size and the decision you need to make to " + PORTFOLIO_DATA.personal.email + "."
  }
];

export const AIConsole: React.FC = () => {
  const [activeQuery, setActiveQuery] = useState<string>('');
  const [activeAnswer, setActiveAnswer] = useState<string>(PRESETS[0].answer);
  const [displayedAnswer, setDisplayedAnswer] = useState<string>(PRESETS[0].answer);
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [inputVal, setInputVal] = useState<string>('');

  const triggerTypewriter = (text: string) => {
    setIsTyping(true);
    setDisplayedAnswer('');
    let idx = 0;
    const interval = setInterval(() => {
      idx += 3;
      setDisplayedAnswer(text.slice(0, idx));
      if (idx >= text.length) {
        clearInterval(interval);
        setDisplayedAnswer(text);
        setIsTyping(false);
      }
    }, 12);
  };

  const handleSelectPreset = (preset: PreSetQuestion) => {
    setActiveQuery(preset.query);
    setActiveAnswer(preset.answer);
    triggerTypewriter(preset.answer);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim() || isTyping) return;

    const userText = inputVal.trim();
    setActiveQuery(userText);
    setInputVal('');

    // Match best response from knowledge base
    const lower = userText.toLowerCase();
    let best = PRESETS[0].answer;
    if (/workshop|offsite|travel|corporate training|advisory|contact|speak|hire/.test(lower)) {
      best = PRESETS[4].answer;
    } else if (/\b(kenzai|cto)\b/.test(lower)) {
      best = 'I served as Co-Founder & CTO at Kenzai Intelligence from August to November 2026. ' + PORTFOLIO_DATA.personal.bio;
    } else if (lower.includes('security') || lower.includes('inject') || lower.includes('browser') || lower.includes('comet')) {
      best = PRESETS[1].answer;
    } else if (lower.includes('outskill') || lower.includes('course') || lower.includes('train') || lower.includes('learn') || lower.includes('class')) {
      best = PRESETS[2].answer;
    } else if (lower.includes('artifin') || lower.includes('exit') || lower.includes('invest') || lower.includes('startup') || lower.includes('beehiiv')) {
      best = PRESETS[3].answer;
    } else if (lower.includes('forbes')) {
      best = "I’m a former Forbes Technology Council member. You can find my writing and interviews at https://www.harshith.com/media.";
    }

    triggerTypewriter(best);
  };

  return (
    <section className="w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto [overflow-wrap:anywhere]">
      {/* Eyebrow & Header */}
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono uppercase tracking-widest mb-4">
          <TerminalWindow size={14} weight="bold" />
          <span>Interactive Knowledge Grounding</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-5">
          Questions about my work
        </h2>
        <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
          Choose a question or type a topic. This demo matches your words to answers I’ve prepared.
        </p>
      </div>

      {/* Terminal Double-Bezel Frame */}
      <div className="bezel-outer p-1.5 sm:p-2 rounded-[2rem] max-w-4xl mx-auto">
        <div className="bezel-inner rounded-[calc(2rem-0.375rem)] p-5 sm:p-8">
          
          {/* Terminal Window Top Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 text-xs font-mono text-zinc-400">
                hv-architect-agent://session-v2.5
              </span>
            </div>

            <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>ONLINE · GROUNDED IN PORTFOLIO</span>
            </div>
          </div>

          {/* Quick Query Chips */}
          <div className="mb-6">
            <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 block mb-2 font-semibold">
              Select Curated Inquiry:
            </span>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  onClick={() => handleSelectPreset(p)}
                  disabled={isTyping}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                    activeQuery === p.query
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/5'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Terminal Output Screen */}
          <div className="p-4 sm:p-6 rounded-2xl bg-[#030407] border border-white/10 min-h-[220px] mb-6 font-mono text-xs sm:text-sm text-zinc-200 leading-relaxed shadow-inner">
            {activeQuery && (
              <div className="text-zinc-400 mb-3 flex items-start gap-2">
                <span className="text-indigo-400 font-bold select-none">&gt;</span>
                <span className="text-white font-medium">{activeQuery}</span>
              </div>
            )}

            <div className="flex items-start gap-2">
              <span className="text-emerald-400 font-bold select-none">&lambda;</span>
              <div className="flex-1">
                <p className="text-zinc-200 leading-relaxed whitespace-pre-wrap">
                  {displayedAnswer}
                  {isTyping && (
                    <span className="inline-block w-2 h-4 bg-emerald-400 ml-1 animate-pulse align-middle" />
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Prompt Input Box */}
          <form onSubmit={handleCustomSubmit} className="relative">
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Ask about an AI workshop, consulting or teaching…"
              disabled={isTyping}
              className="w-full pl-4 pr-12 py-3 rounded-xl bg-black/50 border border-white/10 text-xs sm:text-sm font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all"
            />
            <button
              type="submit"
              disabled={!inputVal.trim() || isTyping}
              aria-label="Send query"
              className="absolute right-2 top-2 p-2 rounded-lg bg-emerald-400 text-zinc-950 hover:bg-emerald-300 disabled:opacity-30 transition-all cursor-pointer"
            >
              <PaperPlaneRight size={14} weight="bold" />
            </button>
          </form>

        </div>
      </div>
    </section>
  );
};

