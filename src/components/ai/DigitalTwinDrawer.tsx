import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport, type UIMessage } from 'ai';
import {
  AlertCircle,
  ArrowUp,
  Sparkles,
  Square,
  X,
} from 'lucide-react';
import { buildPortfolioKnowledgeDocs, profile } from '@/data/portfolioData';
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

export function DigitalTwinDrawer({ open, onOpenChange }: DigitalTwinDrawerProps) {
  const [input, setInput] = useState('');
  const [lastQuery, setLastQuery] = useState('');
  const listRef = useRef<HTMLDivElement>(null);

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

  // Show local transparent retrieval preview while server streams grounded output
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

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-line bg-canvas shadow-2xl focus:outline-none">
          {/* Header */}
          <div className="flex items-start justify-between gap-3 border-b border-line px-5 py-4">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
                <Dialog.Title className="text-sm font-semibold text-ink">
                  Ask Raj — AI Digital Twin
                </Dialog.Title>
              </div>
              <Dialog.Description className="mt-1 font-mono text-[11px] text-ink-muted">
                Serverless RAG · /api/chat · Cmd/Ctrl + K
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close AI Digital Twin"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface text-ink-secondary hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          {/* Starter chips */}
          <div className="border-b border-line bg-surface-muted/40 px-5 py-3">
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

          {/* Messages */}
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
                    'The AI endpoint is unavailable right now. To enable live streaming replies, deploy with server-side GOOGLE_GENERATIVE_AI_API_KEY (or OPENAI_API_KEY) configured in Netlify.'}
                </span>
              </div>
            ) : null}
          </div>

          {/* Input composer */}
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
                placeholder="Ask about projects, RAG, stack..."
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
              Grounded only on verified portfolio data · API key never exposed to browser
            </p>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
