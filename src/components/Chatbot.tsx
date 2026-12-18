import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  X,
  Send,
  Loader2,
  KeyRound,
  RotateCcw,
  Maximize2,
  Minimize2,
  Copy,
  Check,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { GoogleGenAI } from '@google/genai';
import ReactMarkdown, { type Components } from 'react-markdown';
import { portfolioData } from '../lib/portfolioData';
import { projects } from '../data/projects';
import { publications, statusLabel } from '../data/publications';

interface Message {
  role: 'user' | 'model';
  content: string;
}

const QUICK_PROMPTS = [
  'FlyRank AI experience',
  'Research areas',
  'Projects summary',
  'Tech stack',
];

const INITIAL_MESSAGE: Message = {
  role: 'model',
  content:
    "Hi! I'm Rakib's portfolio assistant. Ask me about his **FlyRank AI experience**, **research areas**, **projects**, or **tech stack**.",
};

function formatDisplayUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.replace(/^www\./, '');
    const path = parsed.pathname === '/' ? '' : parsed.pathname.replace(/\/$/, '');
    const compact = `${host}${path}`;
    return compact.length > 44 ? `${compact.slice(0, 41)}...` : compact;
  } catch {
    return rawUrl;
  }
}

/** Convert bare URLs and email addresses into clean Markdown links without touching existing Markdown links or code blocks. */
function linkifyMarkdown(text: string): string {
  const tokenRegex =
    /(```[\s\S]*?```|`[^`]+`|\[[^\]]+\]\([^)]+\)|mailto:[^\s)]+|https?:\/\/[^\s<>()]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,})/g;

  return text.replace(tokenRegex, (match) => {
    if (match.startsWith('`') || match.startsWith('[') || match.startsWith('mailto:')) {
      return match;
    }
    if (match.startsWith('http://') || match.startsWith('https://')) {
      const cleanUrl = match.replace(/[.,;:!?)]+$/, '');
      const trailing = match.slice(cleanUrl.length);
      return `[${formatDisplayUrl(cleanUrl)}](${cleanUrl})${trailing}`;
    }
    return `[${match}](mailto:${match})`;
  });
}

const markdownComponents: Components = {
  h1: ({ children }) => (
    <h1 className="text-sm font-semibold text-foreground mt-3 mb-1.5 first:mt-0">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-[13.5px] font-semibold text-foreground mt-3 mb-1.5 first:mt-0">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-[13px] font-semibold text-foreground mt-2.5 mb-1 first:mt-0">{children}</h3>
  ),
  p: ({ children }) => <p className="mb-2.5 last:mb-0 leading-[1.65]">{children}</p>,
  ul: ({ children }) => (
    <ul className="my-2 pl-4 list-disc space-y-1.5 marker:text-primary/80">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="my-2 pl-4 list-decimal space-y-1.5 marker:text-primary/80">{children}</ol>
  ),
  li: ({ children }) => <li className="leading-[1.6] pl-0.5">{children}</li>,
  strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
  em: ({ children }) => <em className="italic text-muted-foreground">{children}</em>,
  blockquote: ({ children }) => (
    <blockquote className="my-2 border-l-2 border-primary/50 pl-3 text-muted-foreground italic">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-3 border-border/70" />,
  pre: ({ children }) => (
    <pre className="my-2 overflow-x-auto rounded-lg bg-background/90 border border-border/80 p-2.5 text-[11.5px] font-mono leading-relaxed">
      {children}
    </pre>
  ),
  code: ({ className, children }) => {
    const isBlock = Boolean(className?.includes('language-'));
    if (isBlock) {
      return <code className="font-mono text-foreground">{children}</code>;
    }
    return (
      <code className="px-1.5 py-0.5 rounded-md bg-background/80 border border-border/70 font-mono text-[11.5px] text-foreground">
        {children}
      </code>
    );
  },
  a: ({ href, children }) => {
    const isExternal = href?.startsWith('http');
    return (
      <a
        href={href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className="inline-flex items-center gap-1 text-primary font-medium underline decoration-primary/40 underline-offset-2 hover:decoration-primary transition-colors break-words"
      >
        <span>{children}</span>
        {isExternal && <ExternalLink className="w-3 h-3 inline shrink-0 opacity-75" />}
      </a>
    );
  },
};

/** Local deterministic responder supporting English & Bengali queries when Gemini API key is absent or unavailable. */
function localPortfolioAnswer(query: string): string {
  const q = query.toLowerCase();

  // Greetings
  if (/^(hi|hello|hey|assalamu|salam|হাই|হ্যালো|সালাম)\b/i.test(q.trim())) {
    return `Hello! I'm **Rakib Uddin's** AI portfolio assistant. Ask me about his **FlyRank AI internship**, **research areas**, **projects**, **education**, **competitive programming**, or **contact details**.`;
  }

  // Specific project matching first
  const matchedProject = projects.find(
    (p) =>
      q.includes(p.slug.replace(/-/g, ' ')) ||
      q.includes(p.slug) ||
      q.includes(p.title.toLowerCase()) ||
      p.tags.some((t) => q.includes(t.toLowerCase())) ||
      (q.includes('pact') && p.slug === 'pact-hdmr-kd') ||
      (q.includes('hdmr') && p.slug === 'pact-hdmr-kd') ||
      (q.includes('qwen') && p.slug === 'qwen-vlm-alignment') ||
      (q.includes('bangla') && p.slug === 'bangla-qa-mt5') ||
      (q.includes('mt5') && p.slug === 'bangla-qa-mt5') ||
      (q.includes('yolo') && p.slug === 'yolo11-beach-waste') ||
      (q.includes('waste') && p.slug === 'yolo11-beach-waste') ||
      (q.includes('langgraph') && p.slug === 'langgraph-travel-planner') ||
      (q.includes('travel') && p.slug === 'langgraph-travel-planner') ||
      (q.includes('langchain') && p.slug === 'langchain-research-agents') ||
      (q.includes('pet') && p.slug === 'vit-pets') ||
      (q.includes('audio') && p.slug === 'audio-classification') ||
      (q.includes('mlops') && p.slug === 'mlops-car-price'),
  );

  if (matchedProject) {
    const links = [
      matchedProject.github ? `[Code / Model](${matchedProject.github})` : null,
      matchedProject.demo ? `[${matchedProject.demoLabel ?? 'Demo'}](${matchedProject.demo})` : null,
    ]
      .filter(Boolean)
      .join(' · ');

    return `**${matchedProject.title}** (${matchedProject.track} track)\n\n${matchedProject.description}\n\n**Tags:** ${matchedProject.tags.join(', ')}${links ? `\n\n**Links:** ${links}` : ''}`;
  }

  // Experience / FlyRank AI
  if (
    q.includes('experience') ||
    q.includes('intern') ||
    q.includes('flyrank') ||
    q.includes('job') ||
    q.includes('অভিজ্ঞতা') ||
    q.includes('ইন্টার্ন') ||
    q.includes('কাজ')
  ) {
    return `**Machine Learning Engineer (Internship) — FlyRank AI**\n*Jun 2026 – Sep 2026 · 4 mos · Remote (Cox's Bazar, Bangladesh)*\n- Built an end-to-end **Search Intelligence & Content Opportunity Scoring** pipeline using pseudonymized search-performance data.\n- Developed leakage-aware features from search visibility, clicks, traffic, engagement, content freshness, and performance trends.\n- Conducted data validation, leakage audits, error analysis, feature interpretation, and ranked recommendation generation.\n- Translated model outputs into actionable content-review priorities with careful non-causal claims, and published the analysis as a deployed research paper with reproducible notebooks.`;
  }

  // Publications
  if (
    q.includes('publication') ||
    q.includes('paper') ||
    q.includes('preprint') ||
    q.includes('cite') ||
    q.includes('পেপার') ||
    q.includes('পাবলিকেশন')
  ) {
    if (publications.length > 0) {
      return `**Listed Publications (${publications.length}):**\n${publications
        .map((p) => `- **${p.title}** (${statusLabel[p.status]}${p.venue ? `, ${p.venue}` : ''}, ${p.year ?? 'n.d.'})`)
        .join('\n')}`;
    }
    return `The **Publications** section is currently kept as a placeholder — upcoming peer-reviewed papers, workshop manuscripts, and arXiv preprints will be listed under **#publications** once published or posted.`;
  }

  // Research areas
  if (
    q.includes('research') ||
    q.includes('area') ||
    q.includes('nlp') ||
    q.includes('vlm') ||
    q.includes('3d') ||
    q.includes('spatial') ||
    q.includes('world') ||
    q.includes('embodied') ||
    q.includes('xai') ||
    q.includes('রিসার্চ') ||
    q.includes('গবেষণা')
  ) {
    return `Rakib's core AI research areas are:\n- **Natural Language Processing (NLP)**\n- **Vision-Language Models (VLMs)**\n- **3D Vision**\n- **Spatial Intelligence**\n- **World Models**\n- **Embodied AI**\n- **Explainable AI (XAI)**\n\nSee the **#research-interests** section for details on each focus area.`;
  }

  // Projects overview
  if (q.includes('project') || q.includes('experiment') || q.includes('প্রজেক্ট')) {
    const rCount = projects.filter((p) => p.track === 'research').length;
    const eCount = projects.filter((p) => p.track === 'engineering').length;
    return `All **${projects.length} projects** (${rCount} research experiments & ${eCount} engineering systems) are listed under **#projects**:\n${projects
      .map((p) => `- **${p.title}** (*${p.track}*)`)
      .join('\n')}`;
  }

  // Education & Certifications
  if (
    q.includes('education') ||
    q.includes('university') ||
    q.includes('degree') ||
    q.includes('cgpa') ||
    q.includes('gpa') ||
    q.includes('course') ||
    q.includes('certif') ||
    q.includes('পড়াশোনা') ||
    q.includes('শিক্ষা')
  ) {
    return `**Education:**\n- **B.Sc. in Computer Science & Engineering** — Cox's Bazar International University (2023–2027, GPA: 3.62 / 4.00)\n\n**Certifications:** Deep Learning Specialization (Andrew Ng, in progress), Quantum Program – 2025, Deep Learning & Reinforcement Learning (IBM), Machine Learning with Python (IBM).`;
  }

  // Competitive Programming
  if (
    q.includes('competitive') ||
    q.includes('codeforces') ||
    q.includes('leetcode') ||
    q.includes('codechef') ||
    q.includes('cp') ||
    q.includes('problem')
  ) {
    return `**Competitive Programming (1,200+ problems solved):**\n- **Codeforces** (@Rakib731): Pupil · 1294 rating · 900+ solved\n- **CodeChef** (@rakib730): 3★ · 1707 max rating\n- **LeetCode** (@rakib730): 1538 rating (Top 20%) · 200+ solved`;
  }

  // Skills & Stack
  if (q.includes('skill') || q.includes('stack') || q.includes('tool') || q.includes('tech') || q.includes('স্কিল')) {
    return `**Technical Stack:**\n- **AI / ML:** PyTorch, TensorFlow, Keras, Hugging Face Transformers, Scikit-learn, OpenCV, YOLOv5\n- **LLM & Automation:** LangChain, RAG, GraphRAG, FastAPI, Gradio\n- **Engineering & MLOps:** Python, C/C++, TypeScript, React, Golang, Docker, Kubernetes, MLflow, DVC, Grafana, Git`;
  }

  // About / Who is Rakib
  if (q.includes('who') || q.includes('about') || q.includes('rakib') || q.includes('কে') || q.includes('পরিচয়')) {
    return `**Rakib Uddin** is an AI Researcher and Machine Learning Engineer studying B.Sc. CSE at Cox's Bazar International University. He previously interned as a Machine Learning Engineer at **FlyRank AI** and focuses on NLP, VLMs, 3D Vision, Spatial Intelligence, World Models, Embodied AI, and Explainable AI (XAI).`;
  }

  // Contact / CV
  if (
    q.includes('contact') ||
    q.includes('email') ||
    q.includes('hire') ||
    q.includes('collaborat') ||
    q.includes('cv') ||
    q.includes('resume') ||
    q.includes('যোগাযোগ')
  ) {
    return `**Contact Rakib Uddin:**\n- **Email:** [rakibuddinraki2003@gmail.com](mailto:rakibuddinraki2003@gmail.com)\n- **GitHub:** [MDrakib-uddin](https://github.com/MDrakib-uddin)\n- **ORCID:** [0009-0008-7062-7593](https://orcid.org/0009-0008-7062-7593)\n- **Hugging Face:** [rakib730](https://huggingface.co/rakib730)\n- **LinkedIn:** [Rakib Uddin](https://www.linkedin.com/in/rakib-uddin-4050381b4/)\n- **CV:** Download directly from the Hero section (\`/Rakib-resume.pdf\`).`;
  }

  return `I can answer questions about Rakib's **FlyRank AI internship**, **7 research areas** (NLP, VLMs, 3D Vision, Spatial Intelligence, World Models, Embodied AI, XAI), **projects**, **education**, **competitive programming**, **tech stack**, or **contact info**. Try clicking one of the quick topics below or connect a Gemini API key via the key icon above for open-ended AI chat.`;
}

const STORAGE_KEY = 'portfolio_gemini_api_key';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showKeyConfig, setShowKeyConfig] = useState(false);
  const [customKey, setCustomKey] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [keyDraft, setKeyDraft] = useState(customKey);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const envApiKey = (import.meta.env.VITE_GEMINI_API_KEY as string | undefined)?.trim();
  const activeApiKey = customKey.trim() || envApiKey || '';

  const ai = React.useMemo(
    () => (activeApiKey ? new GoogleGenAI({ apiKey: activeApiKey }) : null),
    [activeApiKey],
  );

  const chatSessionRef = useRef<ReturnType<GoogleGenAI['chats']['create']> | null>(null);
  const activeModelRef = useRef<string>('gemini-2.5-flash');

  useEffect(() => {
    chatSessionRef.current = null;
    if (ai) {
      try {
        activeModelRef.current = 'gemini-2.5-flash';
        chatSessionRef.current = ai.chats.create({
          model: activeModelRef.current,
          config: {
            systemInstruction: portfolioData,
            temperature: 0.5,
          },
        });
      } catch (error) {
        console.error('Failed to initialize Gemini:', error);
      }
    }
  }, [ai]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen, isTyping]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => textareaRef.current?.focus(), 180);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 108)}px`;
  }, [input]);

  const sendMessageText = async (userMsg: string) => {
    if (!userMsg.trim()) return;
    const trimmed = userMsg.trim();
    setMessages((prev) => [...prev, { role: 'user', content: trimmed }]);

    if (!activeApiKey || !ai) {
      setMessages((prev) => [...prev, { role: 'model', content: localPortfolioAnswer(trimmed) }]);
      return;
    }

    setIsTyping(true);
    try {
      if (!chatSessionRef.current) {
        chatSessionRef.current = ai.chats.create({
          model: activeModelRef.current,
          config: { systemInstruction: portfolioData, temperature: 0.5 },
        });
      }
      const response = await chatSessionRef.current.sendMessage({ message: trimmed });
      const aiResponseText = response.text || localPortfolioAnswer(trimmed);
      setMessages((prev) => [...prev, { role: 'model', content: aiResponseText }]);
    } catch (primaryError) {
      // Retry once with gemini-2.0-flash if gemini-2.5-flash is unavailable for this key
      try {
        const fallbackChat = ai.chats.create({
          model: 'gemini-2.0-flash',
          config: { systemInstruction: portfolioData, temperature: 0.5 },
        });
        chatSessionRef.current = fallbackChat;
        activeModelRef.current = 'gemini-2.0-flash';
        const retryResponse = await fallbackChat.sendMessage({ message: trimmed });
        const retryText = retryResponse.text || localPortfolioAnswer(trimmed);
        setMessages((prev) => [...prev, { role: 'model', content: retryText }]);
      } catch (fallbackError) {
        console.error('Gemini error:', primaryError, fallbackError);
        setMessages((prev) => [
          ...prev,
          {
            role: 'model',
            content: `${localPortfolioAnswer(trimmed)}\n\n*(Note: Gemini API call failed — answered using local portfolio index.)*`,
          },
        ]);
      }
    } finally {
      setIsTyping(false);
    }
  };

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || isTyping) return;
    const text = input;
    setInput('');
    await sendMessageText(text);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void handleSend();
    }
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    chatSessionRef.current = null;
    setCopiedIdx(null);
  };

  const handleCopyMessage = async (content: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx((curr) => (curr === idx ? null : curr)), 1500);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  const saveKey = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = keyDraft.trim();
    setCustomKey(cleaned);
    try {
      if (cleaned) localStorage.setItem(STORAGE_KEY, cleaned);
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors in private browsing
    }
    setShowKeyConfig(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 px-3.5 py-3 rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:opacity-95 hover:-translate-y-0.5 transition-all duration-200 ${
          isOpen ? 'hidden' : 'flex items-center gap-2'
        }`}
        aria-label="Open AI Portfolio Assistant"
      >
        <Sparkles className="w-4 h-4" />
        <span className="hidden sm:inline text-xs font-mono font-medium tracking-tight">Ask AI</span>
      </button>

      <div
        className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col bg-surface/98 backdrop-blur-xl border border-border/90 rounded-2xl shadow-[0_24px_60px_-15px_rgba(15,23,42,0.22)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] transition-all duration-200 transform origin-bottom-right overflow-hidden ${
          isExpanded
            ? 'w-[calc(100vw-2rem)] sm:w-[540px] h-[660px] max-h-[86vh]'
            : 'w-[calc(100vw-2rem)] sm:w-[425px] h-[560px] max-h-[84vh]'
        } ${isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border/80 bg-surface-elevated/70">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3 className="font-display font-semibold text-sm text-foreground leading-tight truncate">
                Research Assistant
              </h3>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    activeApiKey ? 'bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.6)]' : 'bg-amber-500'
                  }`}
                />
                <span className="text-[11px] font-mono text-muted-foreground leading-none">
                  {activeApiKey ? 'Gemini Live' : 'Portfolio Index'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-0.5">
            {messages.length > 1 && (
              <button
                type="button"
                onClick={handleReset}
                className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                title="New conversation"
                aria-label="Reset conversation"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              className="hidden sm:inline-flex p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              title={isExpanded ? 'Compact view' : 'Expand view'}
              aria-label={isExpanded ? 'Compact view' : 'Expand view'}
            >
              {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => setShowKeyConfig((prev) => !prev)}
              className={`p-1.5 rounded-lg transition-colors ${
                showKeyConfig
                  ? 'bg-primary/15 text-primary'
                  : 'hover:bg-muted text-muted-foreground hover:text-foreground'
              }`}
              title="Configure Gemini API key"
              aria-label="Configure Gemini API key"
            >
              <KeyRound className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close assistant"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Optional API Key Bar */}
        {showKeyConfig && (
          <form onSubmit={saveKey} className="px-4 py-3 border-b border-border bg-muted/40 space-y-2 font-chat">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-mono text-muted-foreground">
                Custom Gemini API Key (browser-only)
              </label>
              {customKey && (
                <button
                  type="button"
                  onClick={() => {
                    setKeyDraft('');
                    setCustomKey('');
                    try {
                      localStorage.removeItem(STORAGE_KEY);
                    } catch {
                      // Ignore
                    }
                    setShowKeyConfig(false);
                  }}
                  className="text-[11px] font-mono text-destructive hover:underline"
                >
                  Clear custom
                </button>
              )}
            </div>
            <div className="flex gap-2">
              <input
                type="password"
                value={keyDraft}
                onChange={(e) => setKeyDraft(e.target.value)}
                placeholder={envApiKey ? 'Using environment key' : 'Paste API key...'}
                className="flex-1 bg-background border border-border rounded-lg px-2.5 py-1.5 text-xs font-mono text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-mono font-medium hover:opacity-90 transition-opacity"
              >
                Save
              </button>
            </div>
          </form>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto chat-scrollbar px-4 py-4 space-y-4 font-chat">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start items-start'}`}
            >
              {msg.role === 'model' && (
                <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-primary/10 border border-primary/15 flex items-center justify-center text-primary mt-0.5">
                  <Bot className="w-3.5 h-3.5" />
                </div>
              )}

              <div
                className={`group relative ${
                  msg.role === 'user'
                    ? 'max-w-[82%] rounded-2xl rounded-tr-sm px-3.5 py-2.5 bg-primary text-primary-foreground text-[13.5px] leading-relaxed shadow-sm'
                    : 'max-w-[88%] rounded-2xl rounded-tl-sm px-3.5 py-3 bg-surface-elevated/90 text-foreground border border-border/75 text-[13.5px] shadow-[0_1px_2px_rgba(0,0,0,0.03)]'
                }`}
              >
                {msg.role === 'user' ? (
                  <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                ) : (
                  <>
                    <div className="min-w-0 pr-5">
                      <ReactMarkdown components={markdownComponents}>
                        {linkifyMarkdown(msg.content)}
                      </ReactMarkdown>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleCopyMessage(msg.content, idx)}
                      className="absolute top-2.5 right-2.5 p-1 rounded-md text-muted-foreground/60 hover:text-foreground hover:bg-muted/80 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all"
                      title="Copy response"
                      aria-label="Copy response"
                    >
                      {copiedIdx === idx ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-2.5 justify-start items-start">
              <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-primary/10 border border-primary/15 flex items-center justify-center text-primary mt-0.5">
                <Bot className="w-3.5 h-3.5" />
              </div>
              <div className="bg-surface-elevated/90 rounded-2xl rounded-tl-sm px-3.5 py-2.5 flex items-center gap-2 border border-border/75">
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/70 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/70 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-primary/70 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                <span className="text-[11px] font-mono text-muted-foreground">Thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick prompts */}
        <div className="px-3.5 py-2 border-t border-border/60 bg-surface-elevated/40 font-chat">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={isTyping}
                onClick={() => void sendMessageText(prompt)}
                className="shrink-0 px-2.5 py-1 rounded-full bg-surface border border-border/80 text-[11px] font-medium text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-colors disabled:opacity-50"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Composer */}
        <div className="p-3 border-t border-border/80 bg-surface-elevated/50 font-chat">
          <form
            onSubmit={handleSend}
            className="flex items-end gap-2 bg-background border border-border rounded-xl px-3 py-2 focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/20 transition-all"
          >
            <textarea
              ref={textareaRef}
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about experience, research, projects..."
              className="flex-1 resize-none bg-transparent text-[13px] leading-relaxed text-foreground placeholder:text-muted-foreground/75 focus:outline-none max-h-[108px] chat-scrollbar py-0.5"
              disabled={isTyping}
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="shrink-0 w-8 h-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
              aria-label="Send message"
            >
              {isTyping ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default Chatbot;
