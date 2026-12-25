import { useEffect, useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import {
  AlertTriangle,
  Check,
  Mic,
  Play,
  RotateCcw,
  ShieldCheck,
  Square,
  Terminal,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

/* -------------------------------------------------------------------------- */
/*  1. ACP v1 JSON-RPC Event Trace Simulator                                  */
/* -------------------------------------------------------------------------- */

interface TraceStep {
  dir: 'client→rt' | 'rt→cli' | 'cli→rt' | 'rt→ui';
  method: string;
  note: string;
  payload: string;
}

const ACP_SCENARIOS: Record<string, { label: string; steps: TraceStep[] }> = {
  auth: {
    label: 'Fix auth middleware bug',
    steps: [
      {
        dir: 'client→rt',
        method: 'session/new',
        note: 'Spawns process-isolated CLI agent with secret filtering',
        payload: `{ "jsonrpc": "2.0", "id": 1, "method": "session/new",
  "params": { "agent": "claude-code", "envFilter": { "API_KEYS": "[REDACTED]" } } }`,
      },
      {
        dir: 'rt→cli',
        method: 'session/prompt',
        note: 'Streams user prompt over stdio pipe with session ID',
        payload: `{ "jsonrpc": "2.0", "id": 2, "method": "session/prompt",
  "params": { "sessionId": "sess_01H", "prompt": "Audit JWT middleware expiry check" } }`,
      },
      {
        dir: 'cli→rt',
        method: 'mcp/tool_request',
        note: 'Agent requests tool access — paused for policy check',
        payload: `{ "jsonrpc": "2.0", "method": "mcp/tool_request",
  "params": { "tool": "fs.write_patch", "target": "src/auth/jwt.ts", "risk": "write" } }`,
      },
      {
        dir: 'rt→ui',
        method: 'approval/queued',
        note: 'Routes human-in-the-loop approval card to React chat UI',
        payload: `{ "event": "approval/queued", "decision": "awaiting_user",
  "sessionId": "sess_01H", "resumeSafe": true }`,
      },
      {
        dir: 'rt→ui',
        method: 'session/complete',
        note: 'Patch applied after approval; state persisted for resume',
        payload: `{ "jsonrpc": "2.0", "id": 2, "result": { "status": "completed",
  "filesChanged": 1, "persisted": true } }`,
      },
    ],
  },
  rag: {
    label: 'Index docs into pgvector',
    steps: [
      {
        dir: 'client→rt',
        method: 'session/load',
        note: 'Resumes existing workspace session cleanly',
        payload: `{ "jsonrpc": "2.0", "id": 7, "method": "session/load",
  "params": { "sessionId": "sess_04K", "model": "discovered_live" } }`,
      },
      {
        dir: 'cli→rt',
        method: 'mcp/tool_request',
        note: 'Invokes Docling parser & embedding batch',
        payload: `{ "jsonrpc": "2.0", "method": "mcp/tool_request",
  "params": { "tool": "docling.parse", "source": "spec.pdf", "store": "pgvector" } }`,
      },
      {
        dir: 'rt→ui',
        method: 'stream/chunk',
        note: 'Emits structured progress over WebSocket to UI',
        payload: `{ "event": "stream/chunk", "stage": "upsert", "vectors": "batched" }`,
      },
      {
        dir: 'rt→ui',
        method: 'session/complete',
        note: 'Session ready for follow-up semantic queries',
        payload: `{ "jsonrpc": "2.0", "id": 7, "result": { "status": "ready" } }`,
      },
    ],
  },
};

function AcpTraceSimulator() {
  const [scenarioKey, setScenarioKey] = useState<'auth' | 'rag'>('auth');
  const [visibleCount, setVisibleCount] = useState(2);
  const [playing, setPlaying] = useState(false);

  const scenario = ACP_SCENARIOS[scenarioKey];

  useEffect(() => {
    if (!playing) return;
    if (visibleCount >= scenario.steps.length) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => setVisibleCount((c) => c + 1), 950);
    return () => window.clearTimeout(id);
  }, [playing, visibleCount, scenario.steps.length]);

  const selectScenario = (key: 'auth' | 'rag') => {
    setScenarioKey(key);
    setPlaying(false);
    setVisibleCount(1);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(ACP_SCENARIOS) as ('auth' | 'rag')[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => selectScenario(key)}
              className={cn(
                'rounded-md border px-3 py-1.5 font-mono text-xs transition-colors',
                scenarioKey === key
                  ? 'border-accent bg-accent-soft text-accent'
                  : 'border-line bg-surface-muted text-ink-secondary hover:text-ink'
              )}
            >
              {ACP_SCENARIOS[key].label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (visibleCount >= scenario.steps.length) setVisibleCount(1);
              setPlaying((p) => !p);
            }}
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-accent px-3 font-mono text-xs font-medium text-accent-fg hover:bg-accent-hover"
          >
            {playing ? (
              <>
                <Square className="h-3 w-3 fill-current" aria-hidden="true" />
                Pause
              </>
            ) : (
              <>
                <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                {visibleCount >= scenario.steps.length ? 'Replay' : 'Play trace'}
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setVisibleCount(1);
            }}
            aria-label="Reset trace"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface text-ink-secondary hover:text-ink"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="space-y-2.5 rounded-lg border border-line bg-canvas p-4 font-mono text-xs">
        {scenario.steps.slice(0, visibleCount).map((step, idx) => (
          <div
            key={`${scenarioKey}-${idx}`}
            className="rounded-md border border-line bg-surface p-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="rounded bg-surface-muted px-1.5 py-0.5 text-[10px] text-ink-muted tabular-nums">
                  0{idx + 1}
                </span>
                <span className="text-accent">{step.dir}</span>
                <span className="font-semibold text-ink">{step.method}</span>
              </div>
              <span className="font-sans text-[11px] text-ink-muted">{step.note}</span>
            </div>
            <pre className="mt-2 overflow-x-auto text-[11px] leading-relaxed text-ink-secondary">
              {step.payload}
            </pre>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  2. MCP Human-in-the-Loop Approval Card Sandbox                            */
/* -------------------------------------------------------------------------- */

type ApprovalStatus = 'pending' | 'approved' | 'denied';
type PolicyMode = 'ask' | 'allow' | 'deny';

interface ToolRequest {
  id: string;
  tool: string;
  risk: 'low' | 'medium' | 'high';
  summary: string;
  args: string;
}

const INITIAL_REQUESTS: ToolRequest[] = [
  {
    id: 'db-read',
    tool: 'postgres.query_readonly',
    risk: 'low',
    summary: 'Inspect recent failed job statuses (SELECT only)',
    args: '{ "sql": "SELECT id, status FROM ocr_jobs WHERE status = \'failed\' LIMIT 10" }',
  },
  {
    id: 'gmail-send',
    tool: 'gmail.create_draft',
    risk: 'medium',
    summary: 'Create reply draft for complaint ticket #412',
    args: '{ "to": "customer@example.com", "subject": "Update on Ticket #412" }',
  },
  {
    id: 'steel-takeover',
    tool: 'steel.browser_takeover',
    risk: 'high',
    summary: 'Hand interactive browser session to operator for 2FA',
    args: '{ "sessionId": "stl_91", "reason": "oauth_consent_required" }',
  },
];

function McpApprovalSandbox() {
  const [statuses, setStatuses] = useState<Record<string, ApprovalStatus>>({
    'db-read': 'pending',
    'gmail-send': 'pending',
    'steel-takeover': 'pending',
  });
  const [policy, setPolicy] = useState<Record<string, PolicyMode>>({
    'db-read': 'ask',
    'gmail-send': 'ask',
    'steel-takeover': 'ask',
  });
  const [expandedId, setExpandedId] = useState<string | null>('db-read');

  const resolveEffective = (req: ToolRequest): ApprovalStatus => {
    if (policy[req.id] === 'allow') return 'approved';
    if (policy[req.id] === 'deny') return 'denied';
    return statuses[req.id] ?? 'pending';
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-ink-secondary">
          Toggle per-tool admin policies or manually approve/deny queued MCP calls.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatuses({
              'db-read': 'pending',
              'gmail-send': 'pending',
              'steel-takeover': 'pending',
            });
            setPolicy({ 'db-read': 'ask', 'gmail-send': 'ask', 'steel-takeover': 'ask' });
          }}
          className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-secondary hover:text-ink"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          Reset queue
        </button>
      </div>

      <div className="space-y-3">
        {INITIAL_REQUESTS.map((req) => {
          const eff = resolveEffective(req);
          const isOpen = expandedId === req.id;
          return (
            <div key={req.id} className="rounded-lg border border-line bg-canvas p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-ink">{req.tool}</span>
                    <span
                      className={cn(
                        'rounded px-1.5 py-0.5 font-mono text-[10px] uppercase',
                        req.risk === 'high'
                          ? 'bg-danger-soft text-danger'
                          : req.risk === 'medium'
                            ? 'bg-accent-soft text-accent'
                            : 'bg-signal-soft text-signal'
                      )}
                    >
                      {req.risk} risk
                    </span>
                    <span className="rounded border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-ink-muted">
                      {eff}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-ink-secondary">{req.summary}</p>
                </div>

                <select
                  aria-label={`Policy for ${req.tool}`}
                  value={policy[req.id]}
                  onChange={(e) =>
                    setPolicy((prev) => ({ ...prev, [req.id]: e.target.value as PolicyMode }))
                  }
                  className="h-8 rounded-md border border-line bg-surface px-2 font-mono text-[11px] text-ink"
                >
                  <option value="ask">Policy: Ask user</option>
                  <option value="allow">Policy: Auto-allow</option>
                  <option value="deny">Policy: Always deny</option>
                </select>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={policy[req.id] !== 'ask'}
                  onClick={() => setStatuses((prev) => ({ ...prev, [req.id]: 'approved' }))}
                  className="inline-flex h-7 items-center gap-1 rounded bg-signal-soft px-2.5 font-mono text-[11px] font-medium text-signal disabled:opacity-40"
                >
                  <Check className="h-3 w-3" aria-hidden="true" />
                  Approve
                </button>
                <button
                  type="button"
                  disabled={policy[req.id] !== 'ask'}
                  onClick={() => setStatuses((prev) => ({ ...prev, [req.id]: 'denied' }))}
                  className="inline-flex h-7 items-center gap-1 rounded bg-danger-soft px-2.5 font-mono text-[11px] font-medium text-danger disabled:opacity-40"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                  Deny
                </button>
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : req.id)}
                  className="ml-auto font-mono text-[11px] text-ink-muted hover:text-ink"
                >
                  {isOpen ? 'Hide JSON' : 'Inspect args'}
                </button>
              </div>

              {isOpen ? (
                <pre className="mt-3 overflow-x-auto rounded border border-line bg-surface p-2.5 font-mono text-[11px] text-ink-secondary">
                  {req.args}
                </pre>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  3. Real-Time Voice Pipeline Turn-Taking Visualizer                        */
/* -------------------------------------------------------------------------- */

const VOICE_STAGES = [
  { id: 'vad', label: 'Silero VAD', tech: 'WebRTC / Daily', detail: 'Detects speech start/stop & barge-in frames locally.' },
  { id: 'stt', label: 'Deepgram STT', tech: 'Streaming Audio', detail: 'Emits partial transcripts before the user finishes speaking.' },
  { id: 'rag', label: 'pgvector RAG', tech: 'asyncpg + Tavily', detail: 'Pulls semantic document chunks, memory, and fresh web context.' },
  { id: 'llm', label: 'LLM Stream', tech: 'Google / OpenAI', detail: 'Generates concise spoken-friendly tokens sentence by sentence.' },
  { id: 'tts', label: 'Cartesia / Piper', tech: 'WebRTC Out', detail: 'Streams synthesized audio back immediately; cancels cleanly on interrupt.' },
] as const;

function VoicePipelineVisualizer() {
  const [stageIndex, setStageIndex] = useState<number>(-1);
  const [interrupted, setInterrupted] = useState(false);

  useEffect(() => {
    if (stageIndex < 0 || stageIndex >= VOICE_STAGES.length - 1 || interrupted) return;
    const id = window.setTimeout(() => setStageIndex((s) => s + 1), 850);
    return () => window.clearTimeout(id);
  }, [stageIndex, interrupted]);

  const startTurn = () => {
    setInterrupted(false);
    setStageIndex(0);
  };

  const interruptTurn = () => {
    setInterrupted(true);
    setStageIndex(0);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-ink-secondary">
          Step through a conversational voice turn — trigger <strong className="text-ink">Interrupt</strong> mid-flight to see WebRTC barge-in cancellation.
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={startTurn}
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-accent px-3 font-mono text-xs font-medium text-accent-fg hover:bg-accent-hover"
          >
            <Play className="h-3 w-3 fill-current" aria-hidden="true" />
            Simulate turn
          </button>
          <button
            type="button"
            disabled={stageIndex < 0}
            onClick={interruptTurn}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-danger/40 bg-danger-soft px-3 font-mono text-xs font-medium text-danger disabled:opacity-40"
          >
            <AlertTriangle className="h-3 w-3" aria-hidden="true" />
            Interrupt (barge-in)
          </button>
        </div>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-5">
        {VOICE_STAGES.map((stage, idx) => {
          const active = idx === stageIndex;
          const done = !interrupted && stageIndex > idx;
          return (
            <div
              key={stage.id}
              className={cn(
                'rounded-lg border p-3 transition-colors',
                active && interrupted
                  ? 'border-danger bg-danger-soft'
                  : active
                    ? 'border-accent bg-accent-soft'
                    : done
                      ? 'border-signal/40 bg-signal-soft/60'
                      : 'border-line bg-canvas'
              )}
            >
              <span className="font-mono text-[10px] uppercase text-ink-muted tabular-nums">
                0{idx + 1}
              </span>
              <p className="mt-1 text-xs font-semibold text-ink">{stage.label}</p>
              <p className="mt-0.5 font-mono text-[10px] text-accent">{stage.tech}</p>
            </div>
          );
        })}
      </div>

      <div className="rounded-lg border border-line bg-canvas px-4 py-3 text-xs text-ink-secondary">
        {interrupted ? (
          <span className="text-danger">
            Barge-in detected by Silero VAD — canceled in-flight LLM &amp; TTS stream and reset pipeline back to Listening.
          </span>
        ) : stageIndex >= 0 ? (
          <span>
            <strong className="font-mono text-ink">{VOICE_STAGES[stageIndex].label}:</strong>{' '}
            {VOICE_STAGES[stageIndex].detail}
          </span>
        ) : (
          <span>Click &ldquo;Simulate turn&rdquo; to trace a full-duplex Pipecat voice pipeline.</span>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Wrapper                                                                   */
/* -------------------------------------------------------------------------- */

export function InteractiveSandboxes() {
  return (
    <div className="studio-card mt-10 p-5 sm:p-8">
      <div className="mb-6 flex flex-col gap-2 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
            Interactive Architecture Simulations · Client-side walkthrough
          </p>
          <h3 className="mt-1 text-xl font-semibold text-ink">
            Agent Protocol, Approval &amp; Voice Sandboxes
          </h3>
        </div>
        <p className="font-mono text-xs text-ink-muted">
          Based on real SolidX, MCP-Master &amp; Pipecat designs
        </p>
      </div>

      <Tabs.Root defaultValue="acp">
        <Tabs.List
          aria-label="Choose interactive architecture simulation"
          className="mb-5 flex flex-wrap gap-2"
        >
          <Tabs.Trigger
            value="acp"
            className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface-muted px-3 py-1.5 font-mono text-xs text-ink-secondary transition-colors data-[state=active]:border-accent data-[state=active]:bg-accent-soft data-[state=active]:text-accent"
          >
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            ACP v1 Trace
          </Tabs.Trigger>
          <Tabs.Trigger
            value="mcp"
            className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface-muted px-3 py-1.5 font-mono text-xs text-ink-secondary transition-colors data-[state=active]:border-accent data-[state=active]:bg-accent-soft data-[state=active]:text-accent"
          >
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            MCP Approvals
          </Tabs.Trigger>
          <Tabs.Trigger
            value="voice"
            className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface-muted px-3 py-1.5 font-mono text-xs text-ink-secondary transition-colors data-[state=active]:border-accent data-[state=active]:bg-accent-soft data-[state=active]:text-accent"
          >
            <Mic className="h-3.5 w-3.5" aria-hidden="true" />
            Voice Pipeline
          </Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="acp" className="focus:outline-none">
          <AcpTraceSimulator />
        </Tabs.Content>
        <Tabs.Content value="mcp" className="focus:outline-none">
          <McpApprovalSandbox />
        </Tabs.Content>
        <Tabs.Content value="voice" className="focus:outline-none">
          <VoicePipelineVisualizer />
        </Tabs.Content>
      </Tabs.Root>
    </div>
  );
}
