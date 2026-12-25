import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import * as Tabs from '@radix-ui/react-tabs';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport, type UIMessage } from 'ai';
import {
  AlertCircle,
  ArrowUp,
  Sparkles,
  Square,
  Terminal,
  X,
} from 'lucide-react';
import {
  buildPortfolioKnowledgeDocs,
  experience,
  profile,
  projects,
  skillGroups,
} from '@/data/portfolioData';
import { chunkDocuments, retrieveChunks } from '@/lib/ragCore';

interface DigitalTwinDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const STARTER_PROMPTS = [
  'Explain SolidX & ACP v1 runtime',
  'How does the Real-Time Voice Agent work?',
  'What is Raj currently doing at Logicloop?',
  'Compare MCP-Master and Venue OCR',
];

function extractMessageText(message: UIMessage): string {
  return message.parts
    .filter((part): part is { type: 'text'; text: string } => part.type === 'text')
    .map((part) => part.text)
    .join('');
}

interface TermLine {
  kind: 'cmd' | 'out';
  text: string;
}

export function DigitalTwinDrawer({ open, onOpenChange }: DigitalTwinDrawerProps) {
  const [activeTab, setActiveTab] = useState<'ai' | 'terminal'>('ai');
  const [input, setInput] = useState('');
  const [lastQuery, setLastQuery] = useState('');
  const [termInput, setTermInput] = useState('');
  const [termLines, setTermLines] = useState<TermLine[]>([
    {
      kind: 'out',
      text: `raj-studio terminal v1.0 · Type "help" to list commands.`,
    },
  ]);

  const listRef = useRef<HTMLDivElement>(null);
  const termRef = useRef<HTMLDivElement>(null);

  const transport = useMemo(() => new DefaultChatTransport({ api: '/api/chat' }), []);
  const { messages, sendMessage, status, stop, error, clearError } = useChat({
    transport,
    messages: [
      {
        id: 'welcome',
        role: 'assistant',
        parts: [
          {
            type: 'text',
            text: `Hi — I'm ${profile.name}'s grounded AI Digital Twin. Ask about his work at ${profile.currentEmployer}, shipped AI systems, stack, or education. Responses stream securely from a Netlify serverless endpoint.`,
          },
        ],
      },
    ],
  });

  const knowledgeChunks = useMemo(
    () => chunkDocuments(buildPortfolioKnowledgeDocs(), 420, 80),
    []
  );

  const matchedSources = useMemo(() => {
    if (!lastQuery) return [];
    const unique = new Map<string, { source: string; sectionId: string }>();
    for (const chunk of retrieveChunks(lastQuery, knowledgeChunks, 3)) {
      if (!unique.has(chunk.source)) {
        unique.set(chunk.source, { source: chunk.source, sectionId: chunk.sectionId });
      }
    }
    return Array.from(unique.values());
  }, [lastQuery, knowledgeChunks]);

  const isBusy = status === 'submitted' || status === 'streaming';

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, isBusy, error]);

  useEffect(() => {
    if (termRef.current) {
      termRef.current.scrollTop = termRef.current.scrollHeight;
    }
  }, [termLines]);

  const submitPrompt = async (prompt: string) => {
    const trimmed = prompt.trim();
    if (!trimmed || isBusy) return;
    clearError();
    setLastQuery(trimmed);
    setInput('');
    await sendMessage({ text: trimmed });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void submitPrompt(input);
  };

  const jumpToSection = (sectionId: string) => {
    onOpenChange(false);
    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const [cmd, ...rest] = trimmed.split(/\s+/);
    const arg = rest.join(' ');
    const lower = cmd.toLowerCase();

    if (lower === 'clear') {
      setTermLines([]);
      setTermInput('');
      return;
    }

    let output = '';
    if (lower === 'help') {
      output = [
        'Available commands:',
        '  whoami            Profile summary',
        '  projects          List shipped projects',
        '  skills            List skill groups',
        '  experience        Work timeline',
        '  contact           Email, phone & links',
        '  goto <section>    Jump (about, projects, architecture, lab, github, skills, experience, contact)',
        '  ask <question>    Switch to AI Digital Twin & ask',
        '  resume            Download latest resume PDF',
        '  clear             Clear terminal output',
      ].join('\n');
    } else if (lower === 'whoami') {
      output = `${profile.name} — ${profile.role}\n${profile.currentEmployer} · ${profile.location}\n${profile.headline}`;
    } else if (lower === 'projects') {
      output = projects
        .map((p, i) => `0${i + 1}. ${p.title} (${p.year}, ${p.status}) — ${p.subtitle}`)
        .join('\n');
    } else if (lower === 'skills') {
      output = skillGroups
        .map((g) => `[${g.title}]\n  ${g.skills.map((s) => s.name).join(', ')}`)
        .join('\n\n');
    } else if (lower === 'experience') {
      output = experience
        .map((e) => `• ${e.role} @ ${e.company} (${e.duration})`)
        .join('\n');
    } else if (lower === 'contact') {
      output = `Email:    ${profile.email}\nPhone:    ${profile.phone}\nGitHub:   ${profile.githubUrl}\nLinkedIn: ${profile.linkedinUrl}`;
    } else if (lower === 'goto') {
      const valid = ['home', 'about', 'projects', 'architecture', 'lab', 'github', 'skills', 'experience', 'education', 'contact'];
      const target = arg.toLowerCase();
      if (valid.includes(target)) {
        output = `Jumping to #${target}...`;
        jumpToSection(target);
      } else {
        output = `Unknown section "${arg}". Valid: ${valid.join(', ')}`;
      }
    } else if (lower === 'resume') {
      const a = document.createElement('a');
      a.href = profile.resumePath;
      a.download = '';
      a.click();
      output = `Downloading ${profile.resumePath}...`;
    } else if (lower === 'ask') {
      if (!arg) {
        output = 'Usage: ask <your question>';
      } else {
        setActiveTab('ai');
        setTermInput('');
        void submitPrompt(arg);
        return;
      }
    } else {
      output = `Command not found: "${cmd}". Type "help" for available commands.`;
    }

    setTermLines((prev) => [
      ...prev,
      { kind: 'cmd', text: `$ ${trimmed}` },
      { kind: 'out', text: output },
    ]);
    setTermInput('');
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-line bg-canvas shadow-2xl focus:outline-none">
          {/* Header */}
          <div className="flex items-start justify-between gap-3 border-b border-line px-5 py-4">
            <div>
              <Dialog.Title className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
                Raj Studio Assistant
              </Dialog.Title>
              <Dialog.Description className="mt-1 font-mono text-[11px] text-ink-muted">
                AI Digital Twin &amp; Interactive CLI · Cmd/Ctrl + K
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close assistant drawer"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface text-ink-secondary hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          <Tabs.Root
            value={activeTab}
            onValueChange={(v) => setActiveTab(v as 'ai' | 'terminal')}
            className="flex min-h-0 flex-1 flex-col"
          >
            <Tabs.List className="grid grid-cols-2 border-b border-line bg-surface-muted/40 p-1.5 font-mono text-xs">
              <Tabs.Trigger
                value="ai"
                className="inline-flex items-center justify-center gap-1.5 rounded px-3 py-1.5 text-ink-secondary transition-colors data-[state=active]:bg-surface data-[state=active]:text-accent data-[state=active]:shadow-xs"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                AI Twin
              </Tabs.Trigger>
              <Tabs.Trigger
                value="terminal"
                className="inline-flex items-center justify-center gap-1.5 rounded px-3 py-1.5 text-ink-secondary transition-colors data-[state=active]:bg-surface data-[state=active]:text-accent data-[state=active]:shadow-xs"
              >
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                Terminal
              </Tabs.Trigger>
            </Tabs.List>

            {/* AI Twin Tab */}
            <Tabs.Content value="ai" className="flex min-h-0 flex-1 flex-col focus:outline-none">
              <div className="border-b border-line bg-surface-muted/30 px-5 py-3">
                <div className="flex flex-wrap gap-1.5">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      disabled={isBusy}
                      onClick={() => void submitPrompt(prompt)}
                      className="rounded-md border border-line bg-surface px-2.5 py-1 text-left text-[11px] text-ink-secondary transition-colors hover:border-accent hover:text-accent disabled:opacity-50"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>

              <div
                ref={listRef}
                role="log"
                aria-live="polite"
                aria-label="Conversation with Raj AI Digital Twin"
                className="flex-1 space-y-4 overflow-y-auto px-5 py-5"
              >
                {messages.map((message) => {
                  const text = extractMessageText(message);
                  const isUser = message.role === 'user';
                  return (
                    <div
                      key={message.id}
                      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={
                          isUser
                            ? 'max-w-[85%] rounded-lg bg-accent px-3.5 py-2.5 text-sm leading-relaxed text-accent-fg'
                            : 'max-w-[92%] rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm leading-relaxed text-ink-secondary'
                        }
                      >
                        <p className="whitespace-pre-wrap">{text}</p>
                      </div>
                    </div>
                  );
                })}

                {matchedSources.length > 0 ? (
                  <div className="rounded-lg border border-line bg-surface-muted/60 p-3">
                    <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                      Matched verified sources
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {matchedSources.map((src) => (
                        <button
                          key={src.source}
                          type="button"
                          onClick={() => jumpToSection(src.sectionId)}
                          className="rounded border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-accent hover:border-accent"
                        >
                          {src.source} →
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}

                {error ? (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-lg border border-danger/40 bg-danger-soft p-3 text-xs leading-relaxed text-danger"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {error.message ||
                        'The AI endpoint is unavailable right now. Deploy with GOOGLE_GENERATIVE_AI_API_KEY (or OPENAI_API_KEY) configured in Netlify — or switch to the Terminal tab.'}
                    </span>
                  </div>
                ) : null}
              </div>

              <form onSubmit={handleSubmit} className="border-t border-line bg-surface px-4 py-3">
                <div className="flex items-center gap-2 rounded-lg border border-line bg-canvas px-3 py-1.5 focus-within:border-accent">
                  <label htmlFor="twin-input" className="sr-only">
                    Ask a question about Raj Nakti
                  </label>
                  <input
                    id="twin-input"
                    type="text"
                    maxLength={800}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about ACP, voice agents, stack..."
                    className="flex-1 bg-transparent py-1.5 text-sm text-ink placeholder:text-ink-muted focus:outline-none"
                  />
                  {isBusy ? (
                    <button
                      type="button"
                      onClick={() => stop()}
                      aria-label="Stop generating"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-surface-muted text-ink hover:bg-line"
                    >
                      <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={!input.trim()}
                      aria-label="Send message"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-accent text-accent-fg transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <ArrowUp className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
                <p className="mt-2 px-1 font-mono text-[10px] text-ink-muted">
                  Grounded on verified portfolio data · Zero API keys in frontend
                </p>
              </form>
            </Tabs.Content>

            {/* Terminal Tab */}
            <Tabs.Content
              value="terminal"
              className="flex min-h-0 flex-1 flex-col bg-canvas font-mono text-xs focus:outline-none"
            >
              <div
                ref={termRef}
                className="flex-1 space-y-2.5 overflow-y-auto px-5 py-4"
              >
                {termLines.map((line, i) => (
                  <pre
                    key={i}
                    className={
                      line.kind === 'cmd'
                        ? 'whitespace-pre-wrap text-accent'
                        : 'whitespace-pre-wrap leading-relaxed text-ink-secondary'
                    }
                  >
                    {line.text}
                  </pre>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runCommand(termInput);
                }}
                className="flex items-center gap-2 border-t border-line bg-surface px-4 py-3"
              >
                <span className="text-signal" aria-hidden="true">
                  $
                </span>
                <label htmlFor="studio-term-input" className="sr-only">
                  Terminal command
                </label>
                <input
                  id="studio-term-input"
                  type="text"
                  autoComplete="off"
                  value={termInput}
                  onChange={(e) => setTermInput(e.target.value)}
                  placeholder="help · projects · whoami · goto lab"
                  className="flex-1 bg-transparent py-1 text-xs text-ink placeholder:text-ink-muted focus:outline-none"
                />
              </form>
            </Tabs.Content>
          </Tabs.Root>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
