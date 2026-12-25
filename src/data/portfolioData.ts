export type ProjectCategory =
  | 'AI Agents'
  | 'Voice & Realtime'
  | 'RAG & OCR'
  | 'Full-Stack'
  | 'IoT & ML';

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
  style?: 'primary' | 'async' | 'feedback';
}

export interface ArchitectureNode {
  id: string;
  label: string;
  layer: string;
  tech: string;
  detail: string;
  tradeoff: string;
  /** Optional relative position hint (0..1 x, 0..1 y) for branching DAG layouts. */
  layout?: { x: number; y: number };
  /** Optional illustrative internal sub-graph for nested drill-down inspection. */
  children?: ArchitectureNode[];
  /** Optional non-linear edges inside the nested sub-graph. */
  childEdges?: ArchitectureEdge[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  problem: string;
  architecture: string;
  highlights: string[];
  categories: ProjectCategory[];
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  year: string;
  status: 'Production' | 'Completed' | 'Archive';
  architectureNodes?: ArchitectureNode[];
  architectureEdges?: ArchitectureEdge[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  type: 'Full-time' | 'Freelance' | 'Internship';
  active?: boolean;
  location?: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: {
    name: string;
    note: string;
  }[];
}

export interface LabEntry {
  id: string;
  tag: string;
  title: string;
  focus: string;
  description: string;
  stack: string[];
  relatedProjectSlug?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  score: string;
  highlights: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  description: string;
}

export const profile = {
  name: 'Raj Nakti',
  role: 'Gen AI Software Engineer',
  headline:
    'Building agentic AI runtimes, real-time voice pipelines, and full-stack LLM systems.',
  subheadline:
    'I architect ACP/MCP orchestration backends, low-latency Pipecat voice agents, LoRA/QLoRA fine-tuned models, serverless OCR pipelines, and production web interfaces.',
  location: 'Navi Mumbai, Maharashtra, India',
  shortLocation: 'Navi Mumbai, India',
  email: 'naktiraj77@gmail.com',
  phone: '+91-9764664021',
  phoneHref: 'tel:+919764664021',
  portfolioUrl: 'https://raj-nakti-portfolio.netlify.app',
  githubUrl: 'https://github.com/RajNakti',
  linkedinUrl: 'https://www.linkedin.com/in/raj-nakti-154b94245',
  calendlyUrl: 'https://calendly.com/naktiraj77/30min',
  resumePath: '/Raj-Nakti-Resume.pdf',
  contactEndpoint: 'https://getform.io/f/avrydvwa',
  currentEmployer: 'Logicloop',
  availabilityLabel: 'Gen AI Software Engineer at Logicloop',
  aboutParagraphs: [
    'I work as a Gen AI Software Engineer at Logicloop, where I architected Agent Client Protocol (ACP v1) runtimes over JSON-RPC/stdio to orchestrate CLI coding agents inside unified streaming chat workspaces, alongside RAG pipelines, TestHub runtime automation, and LoRA/QLoRA fine-tuning.',
    'My work spans the full AI stack: FastAPI + WebSockets, NestJS / TypeORM, React / TypeScript, multi-database agent protections (PostgreSQL, MySQL, SQLite, MSSQL), real-time Pipecat voice pipelines with pgvector memory, and serverless vLLM inference on Runpod.',
    'Outside software engineering, I enjoy painting (winning several taluka- and college-level competitions), sketching, art & craft, swimming, and photography.',
  ],
  principles: [
    'Isolate agent execution with strict secret filtering, session persistence, and human-in-the-loop tool approvals.',
    'Ground LLM outputs in pgvector/RAG retrieval, typed schemas, and predictable failure states.',
    'Build reliable queues, WebSockets, and multi-database guardrails around non-deterministic models.',
  ],
} as const;

export const experience: ExperienceItem[] = [
  {
    id: 'logicloop',
    company: 'Logicloop',
    role: 'Gen AI Software Engineer',
    duration: 'Oct 2025 – Present',
    type: 'Full-time',
    active: true,
    summary:
      'Architecting agentic AI runtimes (ACP v1 & MCP), full-stack streaming agent workspaces, RAG pipelines, runtime automation, and open-source LLM fine-tuning.',
    highlights: [
      'Architected and implemented Agent Client Protocol (ACP v1) over JSON-RPC/stdio in Python (agent-hub-runtime), orchestrating CLI coding agents (Claude Code, OpenAI Codex, GitHub Copilot CLI, Cursor, Factory Droid, OpenCode, Antigravity, Pi) inside unified chat sessions.',
      'Built process-isolated CLI execution pipelines with strict environment/secret filtering, persistent session resume/load lifecycle handling, live model/effort discovery, and human-in-the-loop MCP tool approval routing.',
      'Engineered full-stack agent experiences across FastAPI + WebSockets, NestJS / TypeORM, and React / TypeScript, delivering streaming chat UIs, queued approval cards, live browser preview/takeover, and multi-database (PostgreSQL, MySQL, SQLite, MSSQL) built-in agent protections.',
      "Developed scalable RAG pipelines, prompt templates, media/PDF attachment ingestion, and TestHub runtime automation (psutil process governance and scenario discovery) for the company's open-source AI platform.",
      'Fine-tuned open-source LLMs on domain-specific datasets using LoRA / QLoRA and Unsloth, improving downstream task accuracy while minimizing trainable parameters and preventing catastrophic forgetting.',
    ],
    technologies: [
      'ACP v1',
      'MCP',
      'JSON-RPC',
      'Python',
      'FastAPI',
      'WebSockets',
      'NestJS',
      'TypeORM',
      'React.js',
      'TypeScript',
      'RAG',
      'LoRA',
      'QLoRA',
      'Unsloth',
      'psutil',
    ],
  },
  {
    id: 'akrix-freelance',
    company: 'TT Infotech & Akrix',
    role: 'Freelance Software Developer',
    duration: 'Jan 2024 – Oct 2025',
    type: 'Freelance',
    summary:
      'Delivered full-stack web and mobile products with production AI integrations, workflow automation, ERP/CRM platforms, and analytics dashboards.',
    highlights: [
      'Delivered full-stack web and mobile applications with production AI integrations, including intelligent workflow automation, conversational chatbots, and custom AI agents for real-world business operations.',
      'Designed and deployed scalable ERP, CRM, and digital service platforms featuring AI-driven analytics dashboards to improve operational efficiency and user engagement.',
      'Built end-to-end client solutions integrating third-party REST APIs, payment gateways, authentication flows, and AI-assisted decision-support features.',
    ],
    technologies: [
      'React.js',
      'Next.js',
      'Node.js',
      'TypeScript',
      'PostgreSQL',
      'REST APIs',
      'Agentic AI',
    ],
  },
  {
    id: 'idbi-intech',
    company: 'IDBI Intech Ltd',
    role: 'Machine Learning Engineer Intern',
    duration: 'Dec 2022 – Jul 2023',
    type: 'Internship',
    summary:
      'Built and evaluated ML algorithms and automated data preprocessing pipelines for enterprise workflows.',
    highlights: [
      'Developed and evaluated machine learning algorithms for real-world enterprise workflows, driving measurable improvements in model accuracy and runtime efficiency.',
      'Collaborated with cross-functional engineering and business teams to translate project requirements into production-ready ML architectures.',
      'Built automated data preprocessing pipelines to clean, normalize, and transform large datasets for model training and validation.',
    ],
    technologies: ['Python', 'Machine Learning', 'Data Pipelines', 'Model Evaluation'],
  },
];

export const projects: ProjectItem[] = [
  {
    slug: 'solidx-agent-hub',
    title: 'SolidX Agent & AgentHub Runtime',
    subtitle: 'ACP v1, CLI agent orchestration & agentic AI platform',
    summary:
      'Unified multi-agent platform integrating CLI coding agents (Claude, Codex, Copilot CLI, Cursor, Factory Droid, OpenCode, Antigravity, Pi) via ACP v1 (JSON-RPC/stdio) with sandboxed Steel browser takeover and human-in-the-loop MCP approvals.',
    problem:
      'Different coding CLIs use incompatible protocols, leak environment secrets when run naively, and lack unified session resume, browser takeover, or safe approval UX inside web workspaces.',
    architecture:
      'Python agent-hub-runtime communicating over JSON-RPC/stdio (ACP v1) with headless, process-isolated CLIs, bridged via FastAPI + WebSockets and NestJS/TypeORM to a React/TypeScript chat UI with sandboxed Steel browser preview.',
    highlights: [
      'Integrated Claude, Codex, Copilot CLI, Cursor, Factory Droid, OpenCode, Antigravity, and Pi into SolidX via ACP v1 (JSON-RPC/stdio).',
      'Implemented session-aware workspaces, headless CLI execution, MCP tool-call validation and approval flows, and sandboxed Steel browser automation with live WebSocket preview and user handoff/takeover.',
      'Enhanced the React / TypeScript chat UI with dynamic provider/model/effort selectors, concurrent approval cards, session search/rename/pagination, and multi-step execution timers.',
    ],
    categories: ['AI Agents', 'Full-Stack'],
    technologies: [
      'ACP',
      'MCP',
      'JSON-RPC',
      'Python',
      'FastAPI',
      'WebSockets',
      'NestJS',
      'TypeORM',
      'React.js',
      'TypeScript',
      'Steel',
    ],
    githubUrl: 'https://github.com/RajNakti',
    featured: true,
    year: '2026',
    status: 'Production',
    architectureNodes: [
      {
        id: 'ui',
        label: 'Streaming Agent UI',
        layer: 'Client',
        tech: 'React.js + TypeScript + WS',
        layout: { x: 0.08, y: 0.38 },
        detail:
          'Provides dynamic provider/model/effort selectors, queued concurrent approval cards, session search/rename/pagination, and execution timers.',
        tradeoff:
          'Keeps human-in-the-loop approvals explicit and inspectable instead of letting agents execute sensitive tools silently.',
        children: [
          {
            id: 'ui-selector',
            label: 'Model & Effort Picker',
            layer: 'Control',
            tech: 'Dynamic Schema State',
            layout: { x: 0.14, y: 0.2 },
            detail: 'Sample: renders live provider/model/effort options discovered from each ACP adapter.',
            tradeoff: 'Avoids hardcoding stale model lists inside frontend builds.',
          },
          {
            id: 'ui-stream',
            label: 'Token Stream Renderer',
            layer: 'Realtime',
            tech: 'WebSocket + Buffer',
            layout: { x: 0.56, y: 0.2 },
            detail: 'Sample: coalesces streaming text deltas and tool-status badges cleanly at 60fps.',
            tradeoff: 'Batching renders reduces jitter during fast burst outputs.',
          },
          {
            id: 'ui-approvals',
            label: 'Approval Card Queue',
            layer: 'Safety',
            tech: 'Concurrent Queue UI',
            layout: { x: 0.56, y: 0.68 },
            detail: 'Sample: stacks concurrent MCP approval cards with argument previews and timers.',
            tradeoff: 'Prevents users from accidentally approving stale or hidden actions.',
          },
        ],
        childEdges: [
          { from: 'ui-selector', to: 'ui-stream', label: 'model config' },
          { from: 'ui-stream', to: 'ui-approvals', label: 'tool event', style: 'async' },
        ],
      },
      {
        id: 'control',
        label: 'Control Plane & Auth',
        layer: 'Hub',
        tech: 'FastAPI + NestJS / TypeORM',
        layout: { x: 0.36, y: 0.38 },
        detail:
          'Coordinates session persistence, MCP approval routing, multi-database agent protections, and WebSocket fan-out.',
        tradeoff:
          'Splitting orchestration and domain persistence isolates stateful CLI streams from standard CRUD traffic.',
        children: [
          {
            id: 'ctrl-auth',
            label: 'Auth & Policy Guard',
            layer: 'Security',
            tech: 'JWT + Role Rules',
            layout: { x: 0.12, y: 0.44 },
            detail: 'Sample: verifies session ownership before forwarding commands or approvals to runtimes.',
            tradeoff: 'Extra middleware check keeps multi-user workspaces isolated.',
          },
          {
            id: 'ctrl-ws',
            label: 'WS Event Hub',
            layer: 'Transport',
            tech: 'FastAPI WebSockets',
            layout: { x: 0.56, y: 0.16 },
            detail: 'Sample: fans out runtime frames, browser preview frames, and step timers to active clients.',
            tradeoff: 'Stateful sockets require reconnect logic and replay cursors.',
          },
          {
            id: 'ctrl-db',
            label: 'Multi-DB Guardrails',
            layer: 'Persistence',
            tech: 'PG · MySQL · SQLite · MSSQL',
            layout: { x: 0.56, y: 0.7 },
            detail: 'Sample: enforces read/write safety checks before agents run queries on attached databases.',
            tradeoff: 'Per-dialect parsers add maintenance cost but reduce destructive mistakes.',
          },
        ],
        childEdges: [
          { from: 'ctrl-auth', to: 'ctrl-ws', label: 'authorized' },
          { from: 'ctrl-auth', to: 'ctrl-db', label: 'policy', style: 'async' },
        ],
      },
      {
        id: 'acp',
        label: 'AgentHub Runtime',
        layer: 'Protocol',
        tech: 'Python + ACP v1 (stdio)',
        layout: { x: 0.65, y: 0.14 },
        detail:
          'Spawns process-isolated CLI agents with strict env/secret filtering, persistent resume/load lifecycles, and live model discovery.',
        tradeoff:
          'Standardizing on ACP v1 over stdio adds an adapter layer once, then unifies 8+ heterogeneous coding agents.',
        children: [
          {
            id: 'acp-rpc',
            label: 'JSON-RPC Router',
            layer: 'Wire',
            tech: 'ACP v1 stdio',
            layout: { x: 0.1, y: 0.42 },
            detail: 'Sample: multiplexes session/new, session/load, prompts, and tool approvals.',
            tradeoff: 'Structured framing makes replay and unit testing straightforward.',
          },
          {
            id: 'acp-spawn',
            label: 'CLI Process Spawner',
            layer: 'Isolation',
            tech: 'Python Subprocess',
            layout: { x: 0.5, y: 0.12 },
            detail: 'Sample: launches headless coding CLIs in scoped workspaces with clean shutdown handling.',
            tradeoff: 'Per-session processes isolate failures while using slightly more RAM.',
          },
          {
            id: 'acp-env',
            label: 'Env & Secret Filter',
            layer: 'Security',
            tech: 'Allowlist Scrubber',
            layout: { x: 0.5, y: 0.46 },
            detail: 'Sample: strips sensitive host environment variables before booting untrusted tool loops.',
            tradeoff: 'Requires explicit opt-in per required CLI token.',
            children: [
              {
                id: 'env-allow',
                label: 'Allowlist Matcher',
                layer: 'Rule',
                tech: 'Key Prefix Rules',
                layout: { x: 0.12, y: 0.24 },
                detail: 'Sample: permits only safe locale, PATH, and scoped workspace variables.',
                tradeoff: 'Default-deny catches accidental secret leaks early.',
              },
              {
                id: 'env-redact',
                label: 'Output Redactor',
                layer: 'Scrub',
                tech: 'Pattern Filter',
                layout: { x: 0.12, y: 0.7 },
                detail: 'Sample: masks token-like strings before persisting transcripts or sending to UI.',
                tradeoff: 'Regex scrubbing can occasionally mask non-secret hashes.',
              },
              {
                id: 'env-audit',
                label: 'Audit Event Log',
                layer: 'Sink',
                tech: 'Structured JSON',
                layout: { x: 0.62, y: 0.47 },
                detail: 'Sample: records policy decisions without storing raw secret values.',
                tradeoff: 'Compact audit records speed up debugging safely.',
              },
            ],
            childEdges: [
              { from: 'env-allow', to: 'env-audit', label: 'pass/drop' },
              { from: 'env-redact', to: 'env-audit', label: 'redacted', style: 'async' },
            ],
          },
          {
            id: 'acp-state',
            label: 'Session Resume Store',
            layer: 'State',
            tech: 'SQLite / Transcript',
            layout: { x: 0.5, y: 0.8 },
            detail: 'Sample: persists workspace state so sessions resume cleanly across restarts.',
            tradeoff: 'Checkpoint serialization adds minor I/O overhead per turn.',
          },
        ],
        childEdges: [
          { from: 'acp-rpc', to: 'acp-spawn', label: 'spawn' },
          { from: 'acp-rpc', to: 'acp-env', label: 'sanitize' },
          { from: 'acp-rpc', to: 'acp-state', label: 'persist', style: 'async' },
          { from: 'acp-env', to: 'acp-spawn', label: 'clean env', style: 'feedback' },
        ],
      },
      {
        id: 'clis',
        label: '8 CLI Coding Agents',
        layer: 'Workers',
        tech: 'Claude · Codex · Copilot · Cursor+',
        layout: { x: 0.89, y: 0.14 },
        detail:
          'Unified execution across Claude Code, OpenAI Codex, GitHub Copilot CLI, Cursor, Factory Droid, OpenCode, Antigravity, and Pi.',
        tradeoff:
          'Thin per-CLI adapters keep runtime orchestration clean as new agent tools emerge.',
      },
      {
        id: 'sandbox',
        label: 'Browser & Tool Sandbox',
        layer: 'Execution',
        tech: 'Steel + MCP Approvals',
        layout: { x: 0.65, y: 0.66 },
        detail:
          'Runs sandboxed browser automation with live WebSocket preview and seamless user handoff/takeover for gated actions.',
        tradeoff:
          'Live preview adds streaming overhead, but lets engineers intervene immediately on auth or tricky UI steps.',
        children: [
          {
            id: 'sb-steel',
            label: 'Steel Session Pool',
            layer: 'Container',
            tech: 'Headless Chromium',
            layout: { x: 0.12, y: 0.44 },
            detail: 'Sample: spins isolated ephemeral browser contexts per agent session.',
            tradeoff: 'Clean isolation avoids leaking cookies between runs.',
          },
          {
            id: 'sb-preview',
            label: 'Live Preview Stream',
            layer: 'Stream',
            tech: 'WebSocket Frames',
            layout: { x: 0.58, y: 0.16 },
            detail: 'Sample: forwards viewport frames so operators watch actions in real time.',
            tradeoff: 'Frame throttling keeps bandwidth low during rapid navigation.',
          },
          {
            id: 'sb-takeover',
            label: 'Operator Takeover',
            layer: 'Control',
            tech: 'Input Handoff',
            layout: { x: 0.58, y: 0.7 },
            detail: 'Sample: pauses automation while a human solves 2FA or OAuth consent, then resumes.',
            tradeoff: 'Eliminates fragile workarounds for human-gated steps.',
          },
        ],
        childEdges: [
          { from: 'sb-steel', to: 'sb-preview', label: 'frames', style: 'async' },
          { from: 'sb-steel', to: 'sb-takeover', label: 'handoff', style: 'feedback' },
        ],
      },
    ],
    architectureEdges: [
      { from: 'ui', to: 'control', label: 'WS stream' },
      { from: 'control', to: 'acp', label: 'ACP spawn' },
      { from: 'acp', to: 'clis', label: 'JSON-RPC' },
      { from: 'control', to: 'sandbox', label: 'MCP tool', style: 'async' },
      { from: 'sandbox', to: 'ui', label: 'approval / takeover', style: 'feedback' },
    ],
  },
  {
    slug: 'realtime-voice-agent',
    title: 'Real-Time Voice Agent',
    subtitle: 'Pipecat, WebRTC & semantic pgvector RAG pipeline',
    summary:
      'Low-latency conversational voice agent built with Pipecat, Deepgram STT, Google/OpenAI LLMs, Cartesia/Piper TTS, and Silero VAD over WebRTC/Daily — grounded by pgvector RAG, persistent memory, Docling/Crawl4AI ingestion, and Tavily search.',
    problem:
      'Voice conversations break down immediately with high turn-taking latency, missing memory across sessions, or ungrounded answers to document and web queries.',
    architecture:
      'WebRTC/Daily media stream orchestrated by Pipecat with Silero VAD, streaming Deepgram STT into Google/OpenAI LLMs, pulling semantic context from PostgreSQL (asyncpg) + pgvector and Tavily search, and synthesizing speech via Cartesia/Piper.',
    highlights: [
      'Built a low-latency conversational voice pipeline using Pipecat, Deepgram (STT), Google/OpenAI LLMs, Cartesia / Piper (TTS), and Silero VAD over WebRTC / Daily.',
      'Integrated pgvector and PostgreSQL (asyncpg) semantic RAG with persistent user memory.',
      'Added Docling / Crawl4AI document ingestion and real-time Tavily web search tools via FastAPI.',
    ],
    categories: ['Voice & Realtime', 'AI Agents', 'RAG & OCR'],
    technologies: [
      'Pipecat',
      'Deepgram',
      'Cartesia',
      'RAG',
      'pgvector',
      'PostgreSQL',
      'FastAPI',
      'Python',
      'OpenAI APIs',
      'WebRTC',
    ],
    githubUrl: 'https://github.com/RajNakti',
    featured: true,
    year: '2026',
    status: 'Production',
    architectureNodes: [
      {
        id: 'transport',
        label: 'Audio Transport & VAD',
        layer: 'Ingress',
        tech: 'WebRTC / Daily + Silero VAD',
        layout: { x: 0.08, y: 0.4 },
        detail:
          'Streams bidirectional audio with local voice activity detection for snappy interruption and turn-taking handling.',
        tradeoff:
          'WebRTC requires ICE/room setup compared to plain HTTP, but keeps end-to-end voice latency conversational.',
      },
      {
        id: 'stt',
        label: 'Deepgram STT',
        layer: 'Perception',
        tech: 'Pipecat Streaming Audio',
        layout: { x: 0.34, y: 0.4 },
        detail:
          'Transcribes streaming speech frames incrementally so downstream LLM context builds before the caller pauses.',
        tradeoff:
          'Managed streaming STT minimizes latency and CPU load at the cost of per-minute API metering.',
      },
      {
        id: 'memory',
        label: 'pgvector RAG & Memory',
        layer: 'Vector',
        tech: 'PostgreSQL (asyncpg) + Docling',
        layout: { x: 0.62, y: 0.14 },
        detail:
          'Queries async PostgreSQL/pgvector for ingested document chunks and persistent user memory.',
        tradeoff:
          'Unifying relational memory and vector search in pgvector avoids operating a separate vector database.',
        children: [
          {
            id: 'mem-ingest',
            label: 'Docling / Crawl4AI',
            layer: 'Ingest',
            tech: 'Document Parsers',
            layout: { x: 0.12, y: 0.2 },
            detail: 'Sample: converts PDFs and web pages into clean chunked markdown.',
            tradeoff: 'Better layout extraction improves downstream voice accuracy.',
          },
          {
            id: 'mem-pgvec',
            label: 'pgvector Hybrid Store',
            layer: 'Vector',
            tech: 'PostgreSQL + asyncpg',
            layout: { x: 0.56, y: 0.2 },
            detail: 'Sample: stores embeddings alongside relational user memory rows.',
            tradeoff: 'Single database simplifies backups and transactional consistency.',
          },
          {
            id: 'mem-user',
            label: 'User Memory Table',
            layer: 'Memory',
            tech: 'Relational Recall',
            layout: { x: 0.56, y: 0.68 },
            detail: 'Sample: recalls past preferences across separate voice sessions.',
            tradeoff: 'Structured facts beat vector fuzziness for names & preferences.',
          },
        ],
        childEdges: [
          { from: 'mem-ingest', to: 'mem-pgvec', label: 'chunks' },
          { from: 'mem-pgvec', to: 'mem-user', label: 'merge', style: 'async' },
        ],
      },
      {
        id: 'tavily',
        label: 'Tavily Web Search',
        layer: 'Live Tool',
        tech: 'FastAPI Tool Call',
        layout: { x: 0.62, y: 0.68 },
        detail:
          'Fetches real-time web facts via FastAPI only when local pgvector memory needs fresh external context.',
        tradeoff:
          'Conditional invocation keeps latency low on familiar domain queries.',
      },
      {
        id: 'tts',
        label: 'LLM & Voice Synthesis',
        layer: 'Output',
        tech: 'Google/OpenAI + Cartesia/Piper',
        layout: { x: 0.89, y: 0.4 },
        detail:
          'Streams LLM tokens straight into low-latency Cartesia or local Piper synthesis back over WebRTC.',
        tradeoff:
          'Supporting both Cartesia and Piper balances premium voice quality with a fast local fallback.',
      },
    ],
    architectureEdges: [
      { from: 'transport', to: 'stt', label: 'PCM audio' },
      { from: 'stt', to: 'memory', label: 'parallel lookup' },
      { from: 'stt', to: 'tavily', label: 'live search', style: 'async' },
      { from: 'memory', to: 'tts', label: 'context' },
      { from: 'tavily', to: 'tts', label: 'web facts', style: 'async' },
      { from: 'transport', to: 'tts', label: 'barge-in cancel', style: 'feedback' },
    ],
  },
  {
    slug: 'vighnaharta-online-services',
    title: 'Vighnaharta Online Services',
    subtitle: 'AI-enabled digital services platform',
    summary:
      'Full-stack digital services platform integrating BBPS, NSDL PAN, and 100+ services with real-time status tracking, AI-driven document verification, smart form automation, and analytics dashboards.',
    problem:
      'Manual document checking, fragmented third-party service flows, and poor visibility into transactions slowed down daily service operations.',
    architecture:
      'Next.js and TypeScript platform integrating payment workflows, real-time tracking, AI document verification, and analytics dashboards for transactions, user behavior, and commissions.',
    highlights: [
      'Integrated BBPS, NSDL PAN, and 100+ services with real-time status tracking and automated workflows.',
      'Implemented AI-driven document verification and smart form automation to reduce manual overhead.',
      'Developed analytics dashboards for transaction monitoring, user behavior tracking, and commission optimization.',
    ],
    categories: ['Full-Stack', 'AI Agents'],
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'REST APIs', 'React.js'],
    liveUrl: 'https://vighnahartaonlineservice.in',
    githubUrl: 'https://github.com/RajNakti',
    featured: true,
    year: '2025',
    status: 'Production',
  },
  {
    slug: 'venue-ocr-service',
    title: 'Venue OCR Service',
    subtitle: 'Serverless handwritten text extraction backend',
    summary:
      'Scalable asynchronous backend for handwritten text extraction from images using Python, Celery, Redis, PostgreSQL, vLLM, and Docker deployed on Runpod Serverless.',
    problem:
      'Extracting handwritten text accurately under variable image quality requires heavy GPU inference that is expensive to keep running continuously.',
    architecture:
      'Task ingestion queues jobs via Redis and Celery workers, dispatching inference to containerized vLLM endpoints on Runpod Serverless while storing extracted results in PostgreSQL.',
    highlights: [
      'Co-engineered a scalable asynchronous backend for handwritten text extraction using Celery, Redis, and PostgreSQL.',
      'Evaluated vision/OCR models and tuned inference parameters and prompts for maximum accuracy.',
      'Deployed containerized vLLM endpoints on Runpod Serverless.',
    ],
    categories: ['RAG & OCR'],
    technologies: [
      'Python',
      'Celery',
      'Redis',
      'PostgreSQL',
      'vLLM',
      'Runpod Serverless',
      'Docker',
      'OCR',
    ],
    githubUrl: 'https://github.com/RajNakti',
    featured: true,
    year: '2025',
    status: 'Production',
    architectureNodes: [
      {
        id: 'ingest',
        label: 'Document API',
        layer: 'Ingress',
        tech: 'Python + FastAPI',
        layout: { x: 0.08, y: 0.4 },
        detail:
          'Validates uploaded images, generates job IDs, and returns immediately with a polling handle.',
        tradeoff:
          'Async queueing avoids HTTP timeouts during cold-start GPU spin-up.',
      },
      {
        id: 'broker',
        label: 'Redis Job Broker',
        layer: 'Queue',
        tech: 'Redis',
        layout: { x: 0.34, y: 0.4 },
        detail:
          'Buffers burst image uploads, enforces retry policies, and decouples ingress from GPU workers.',
        tradeoff:
          'Adds queue state to operate, but prevents GPU overload and dropped jobs.',
      },
      {
        id: 'worker',
        label: 'Celery Worker Pool',
        layer: 'Orchestration',
        tech: 'Celery',
        layout: { x: 0.6, y: 0.14 },
        detail:
          'Pulls pending OCR jobs concurrently, handles retries/backoff, and invokes serverless inference.',
        tradeoff:
          'Tuned worker concurrency balances throughput against Runpod GPU scaling limits.',
      },
      {
        id: 'meta',
        label: 'Job Status Tracker',
        layer: 'State',
        tech: 'Async Status Events',
        layout: { x: 0.6, y: 0.68 },
        detail:
          'Sample: tracks queued/processing/completed lifecycle timestamps for client polling.',
        tradeoff: 'Explicit state rows make retries and debugging transparent.',
      },
      {
        id: 'inference',
        label: 'Serverless VLM',
        layer: 'Inference',
        tech: 'vLLM + Docker + Runpod',
        layout: { x: 0.88, y: 0.14 },
        detail:
          'Runs tuned prompts and decoding parameters against open-source OCR-capable vision models on demand.',
        tradeoff:
          'Eliminates idle GPU spend; cold starts are absorbed cleanly by async workers.',
        children: [
          {
            id: 'vlm-prep',
            label: 'Image Preprocessor',
            layer: 'Prep',
            tech: 'Resize + Contrast',
            layout: { x: 0.12, y: 0.44 },
            detail: 'Sample: normalizes resolution and orientation before batching.',
            tradeoff: 'Caps token cost and memory spikes on high-res uploads.',
          },
          {
            id: 'vlm-engine',
            label: 'vLLM Container',
            layer: 'Serve',
            tech: 'Docker + Tuned Prompts',
            layout: { x: 0.56, y: 0.18 },
            detail: 'Sample: executes OCR extraction with tuned temperature and prompt templates.',
            tradeoff: 'Serverless scale-to-zero trades cold start for low idle spend.',
          },
          {
            id: 'vlm-validate',
            label: 'Output Validator',
            layer: 'QA',
            tech: 'Structured JSON',
            layout: { x: 0.56, y: 0.68 },
            detail: 'Sample: validates extracted fields before persisting to PostgreSQL.',
            tradeoff: 'Catches malformed responses before downstream consumers see them.',
          },
        ],
        childEdges: [
          { from: 'vlm-prep', to: 'vlm-engine', label: 'tensor batch' },
          { from: 'vlm-engine', to: 'vlm-validate', label: 'raw text', style: 'async' },
        ],
      },
      {
        id: 'store',
        label: 'PostgreSQL Store',
        layer: 'Persistence',
        tech: 'PostgreSQL',
        layout: { x: 0.88, y: 0.68 },
        detail:
          'Persists extracted text, job lifecycle state, and metadata for downstream auditing.',
        tradeoff:
          'Relational schema keeps job queries reliable and transactional.',
      },
    ],
    architectureEdges: [
      { from: 'ingest', to: 'broker', label: 'enqueue' },
      { from: 'broker', to: 'worker', label: 'dispatch' },
      { from: 'ingest', to: 'meta', label: 'job created', style: 'async' },
      { from: 'worker', to: 'inference', label: 'HTTP infer' },
      { from: 'inference', to: 'store', label: 'extracted text' },
      { from: 'meta', to: 'store', label: 'status sync', style: 'async' },
    ],
  },
  {
    slug: 'email-agent',
    title: 'Email-Agent',
    subtitle: 'Automated complaint triage & ticketing pipeline',
    summary:
      'Automated customer-support email pipeline classifying complaints into 4 categories, extracting multi-format file attachments, raising tickets automatically, and supporting both OpenAI APIs and AWS Bedrock.',
    problem:
      'High volumes of unstructured complaint emails with attachments require manual triage before support teams can even create tickets.',
    architecture:
      'FastAPI pipeline with RAG context lookup, pluggable model/embedding backends (OpenAI APIs and AWS Bedrock), attachment parsing, and automated ticket creation in SQLite.',
    highlights: [
      'Collaborated on an automated pipeline that classifies complaints into 4 categories and raises tickets automatically.',
      'Added support for AWS Bedrock models and embeddings alongside multi-format file attachment extraction.',
    ],
    categories: ['AI Agents', 'RAG & OCR'],
    technologies: ['Python', 'FastAPI', 'SQLite', 'RAG', 'OpenAI APIs', 'AWS Bedrock'],
    githubUrl: 'https://github.com/RajNakti',
    featured: true,
    year: '2025',
    status: 'Completed',
  },
  {
    slug: 'mcp-master',
    title: 'MCP-Master',
    subtitle: 'Multi-tool LLM workspace with dynamic permissions',
    summary:
      'ChatGPT-style full-stack workspace integrating Gmail, Google Calendar, and Todoist via MCP, OAuth, and Composio with a dynamic admin permission panel secured by JWT.',
    problem:
      'Giving teams LLM tool-calling access without centralized OAuth handling and per-user permission controls creates security and governance risk.',
    architecture:
      'React.js frontend communicating over JWT-authenticated FastAPI routes to Composio-managed OAuth MCP servers, backed by SQLite and dynamic admin controls.',
    highlights: [
      'Integrated Gmail, Google Calendar, and Todoist via MCP and OAuth using Composio.',
      'Built an admin panel to dynamically register MCP tools and manage granular user permissions, secured with JWT.',
    ],
    categories: ['AI Agents', 'Full-Stack'],
    technologies: [
      'Python',
      'FastAPI',
      'React.js',
      'SQLite',
      'MCP',
      'Composio',
      'OpenAI APIs',
      'JWT & OAuth',
    ],
    githubUrl: 'https://github.com/RajNakti/MCP_tools',
    featured: true,
    year: '2025',
    status: 'Completed',
  },
  {
    slug: 'health-agent',
    title: 'Health-Agent',
    subtitle: 'Document-grounded medical report RAG assistant',
    summary:
      'Conversational health assistant enabling users to upload prescriptions and lab reports for personalized, context-aware insights grounded via RAG and Agno agents.',
    problem:
      'Patients often receive dense prescriptions and lab reports that are difficult to interpret without contextual guidance.',
    architecture:
      'Streamlit UI over a FastAPI backend combining Agno agent orchestration, SQLite storage, OpenAI APIs, and RAG document ingestion/retrieval.',
    highlights: [
      'Enabled users to upload prescriptions and lab reports for context-aware explanations.',
      'Implemented document ingestion and retrieval workflows surfacing potential findings, medication guidance, and home remedies.',
    ],
    categories: ['AI Agents', 'RAG & OCR'],
    technologies: ['Python', 'FastAPI', 'Agno', 'RAG', 'OpenAI APIs', 'SQLite'],
    githubUrl: 'https://github.com/RajNakti',
    featured: false,
    year: '2025',
    status: 'Completed',
  },
  {
    slug: 'olfactory-classification',
    title: 'Olfactory Fruit Ripeness Classifier',
    subtitle: 'IoT electronic nose + ML prediction',
    summary:
      'Low-cost IoT gas sensor array and ML pipeline predicting banana, tomato, and potato ripeness from emitted VOCs to help reduce spoilage.',
    problem:
      'Visual inspection misses early-stage spoilage and internal ripening changes in stored produce.',
    architecture:
      'Gas sensor readings streamed to cloud storage, classified with neural network/ML models in Python, and surfaced via a Flutter mobile app.',
    highlights: [
      'Combined hardware gas sensors, cloud telemetry, ML classification, and a Flutter client.',
      'Evaluated banana, tomato, and potato samples using emitted volatile organic compound patterns.',
    ],
    categories: ['IoT & ML'],
    technologies: ['Python', 'OCR'],
    githubUrl: 'https://github.com/RajNakti/Olfactory-project',
    featured: false,
    year: '2024',
    status: 'Archive',
  },
];

export const labEntries: LabEntry[] = [
  {
    id: 'acp-runtime',
    tag: 'Protocols',
    title: 'ACP v1 & CLI Agent Orchestration',
    focus: 'Process-isolated JSON-RPC/stdio runtimes',
    description:
      'Unifying Claude Code, Codex, Copilot CLI, Cursor, Factory Droid, OpenCode, Antigravity, and Pi behind strict secret filtering, session resume lifecycles, and human-in-the-loop MCP approvals.',
    stack: ['ACP', 'MCP', 'JSON-RPC', 'Python', 'FastAPI', 'WebSockets'],
    relatedProjectSlug: 'solidx-agent-hub',
  },
  {
    id: 'pipecat-voice',
    tag: 'Voice AI',
    title: 'Low-Latency Pipecat & pgvector RAG',
    focus: 'WebRTC turn-taking with persistent memory',
    description:
      'Combining Silero VAD, Deepgram STT, Google/OpenAI LLMs, and Cartesia/Piper TTS with asyncpg + pgvector retrieval, Docling/Crawl4AI ingestion, and Tavily web search.',
    stack: ['Pipecat', 'Deepgram', 'Cartesia', 'pgvector', 'PostgreSQL', 'FastAPI'],
    relatedProjectSlug: 'realtime-voice-agent',
  },
  {
    id: 'lora-qlora-unsloth',
    tag: 'Fine-Tuning',
    title: 'LoRA, QLoRA & Unsloth Adaptation',
    focus: 'Minimizing trainable parameters & forgetting',
    description:
      'Domain-specific open-source LLM fine-tuning workflows designed to boost downstream accuracy while reducing compute footprint and preventing catastrophic forgetting.',
    stack: ['LoRA', 'QLoRA', 'Unsloth', 'Hugging Face', 'Transformers'],
  },
  {
    id: 'browser-testhub',
    tag: 'Automation',
    title: 'Steel Browser Takeover & TestHub',
    focus: 'Sandboxed execution & psutil governance',
    description:
      'Building Playwright and Steel browser automation with live WebSocket preview/handoff alongside psutil process governance and automated scenario discovery.',
    stack: ['Steel', 'Playwright', 'psutil', 'WebSockets', 'Docker'],
    relatedProjectSlug: 'solidx-agent-hub',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'ai-agents-protocols',
    title: 'AI, Agents & Protocols',
    description: 'Agent runtimes, tool protocols, fine-tuning, voice, and retrieval.',
    skills: [
      { name: 'Agentic AI', note: 'Autonomous & human-in-the-loop workflows' },
      { name: 'ACP', note: 'Agent Client Protocol (v1) over JSON-RPC/stdio' },
      { name: 'MCP', note: 'Model Context Protocol tool validation & approvals' },
      { name: 'LLM Tool Calling', note: 'Structured actions & routing' },
      { name: 'RAG', note: 'Retrieval-augmented generation pipelines' },
      { name: 'Prompt Engineering', note: 'Templates, tuning & accuracy evals' },
      { name: 'LoRA', note: 'Parameter-efficient fine-tuning' },
      { name: 'QLoRA', note: 'Quantized low-rank LLM adaptation' },
      { name: 'Unsloth', note: 'Fast memory-efficient training' },
      { name: 'Pipecat', note: 'Real-time voice agent orchestration' },
      { name: 'Deepgram', note: 'Low-latency streaming STT' },
      { name: 'Cartesia', note: 'Natural low-latency TTS' },
      { name: 'NLP', note: 'Language processing & classification' },
      { name: 'OCR', note: 'Handwritten document text extraction' },
      { name: 'Transformers', note: 'Foundation model architectures' },
    ],
  },
  {
    id: 'models-infra',
    title: 'Models & AI Infrastructure',
    description: 'Model providers, serving engines, frameworks, and vector storage.',
    skills: [
      { name: 'OpenAI APIs', note: 'Chat, tool calling & embeddings' },
      { name: 'Anthropic Claude', note: 'Reasoning & coding workflows' },
      { name: 'AWS Bedrock', note: 'Enterprise models & embeddings' },
      { name: 'Hugging Face', note: 'Open-source models & datasets' },
      { name: 'Ollama', note: 'Local model serving' },
      { name: 'vLLM', note: 'High-throughput GPU inference' },
      { name: 'LiteLLM', note: 'Unified multi-provider gateway' },
      { name: 'LangChain', note: 'Orchestration & retrieval chains' },
      { name: 'Agno', note: 'Structured agent framework' },
      { name: 'Composio', note: 'Managed OAuth tool integrations' },
      { name: 'Runpod Serverless', note: 'Containerized on-demand GPU endpoints' },
      { name: 'pgvector', note: 'Semantic vector search in PostgreSQL' },
    ],
  },
  {
    id: 'backend-databases',
    title: 'Backend & Databases',
    description: 'APIs, real-time protocols, task queues, ORMs, and auth.',
    skills: [
      { name: 'Python', note: 'Primary AI & runtime language' },
      { name: 'FastAPI', note: 'Async AI & WebSocket APIs' },
      { name: 'NestJS', note: 'Structured TypeScript backend' },
      { name: 'Node.js', note: 'Server-side JS/TS runtime' },
      { name: 'TypeScript', note: 'Type-safe APIs & frontends' },
      { name: 'REST APIs', note: 'Clean service contracts' },
      { name: 'WebSockets', note: 'Streaming chat & live browser preview' },
      { name: 'JSON-RPC', note: 'ACP v1 stdio agent protocol' },
      { name: 'Celery', note: 'Distributed async job workers' },
      { name: 'Redis', note: 'Queue broker & caching' },
      { name: 'PostgreSQL', note: 'Relational & pgvector production DB' },
      { name: 'SQLite', note: 'Embedded local storage' },
      { name: 'MongoDB', note: 'Document database' },
      { name: 'SQLAlchemy', note: 'Python ORM & migrations' },
      { name: 'TypeORM', note: 'TypeScript ORM for NestJS' },
      { name: 'JWT & OAuth', note: 'Session & delegated tool authentication' },
    ],
  },
  {
    id: 'frontend-cloud-tooling',
    title: 'Frontend, Cloud & Tooling',
    description: 'UI frameworks, containers, systems CLI, and browser automation.',
    skills: [
      { name: 'React.js', note: 'Streaming agent & chat interfaces' },
      { name: 'Next.js', note: 'Full-stack React platforms' },
      { name: 'JavaScript', note: 'Core web language' },
      { name: 'Java', note: 'OOP, DSA & core backend' },
      { name: 'Docker', note: 'Containerized runtimes & vLLM' },
      { name: 'AWS', note: 'Cloud services & Bedrock' },
      { name: 'Git & GitHub', note: 'Version control & open-source collaboration' },
      { name: 'Linux CLI', note: 'Headless execution & server ops' },
      { name: 'psutil', note: 'Process governance & TestHub automation' },
      { name: 'Steel', note: 'Sandboxed browser automation & takeover' },
      { name: 'Playwright', note: 'Automated browser workflows & testing' },
    ],
  },
];

export const education: EducationItem[] = [
  {
    degree: 'Bachelor of Engineering — Information Technology',
    institution: 'Annasaheb Chudaman Patil College of Engineering',
    location: 'Kharghar, Navi Mumbai, India',
    duration: '2020 – 2024',
    score: '8.71 CGPA',
    highlights: [
      'Graduated in Information Technology with an 8.71 CGPA.',
      'Combined coursework with ML internship work at IDBI Intech and freelance product delivery.',
      'Built applied engineering projects across IoT/ML, OCR, RAG, agents, and full-stack web apps.',
    ],
  },
];

export const certifications: CertificationItem[] = [
  {
    title: 'Java – DSA – OOP',
    issuer: 'upGrad',
    year: '2023',
    description: 'Java programming, data structures, algorithms, and object-oriented design.',
  },
  {
    title: 'AWS Builder Series',
    issuer: 'Amazon Web Services',
    year: '2022',
    description: 'Cloud architecture fundamentals and core AWS services for scalable applications.',
  },
  {
    title: 'JavaScript & Bootstrap',
    issuer: 'Udemy',
    year: '2023',
    description: 'Modern JavaScript patterns, async flows, and responsive frontend layout fundamentals.',
  },
];

export const freelanceServices = [
  {
    id: 'ai-agents',
    title: 'AI Agents, ACP & MCP Systems',
    summary:
      'Custom agent runtimes, MCP tool integrations with OAuth & approvals, RAG pipelines, and streaming React/FastAPI copilots grounded on your data.',
    deliverables: [
      'Protocol & tool-permission design',
      'RAG / pgvector ingestion & evaluation',
      'Streaming chat UI & approval workflows',
    ],
    engagement: 'Custom scope',
  },
  {
    id: 'voice-ocr',
    title: 'Real-Time Voice & OCR Pipelines',
    summary:
      'Low-latency Pipecat voice agents over WebRTC and async Celery/Redis/vLLM backends for document and handwritten OCR processing.',
    deliverables: [
      'STT → LLM → TTS streaming pipelines',
      'Dockerized Runpod Serverless / AWS setup',
      'Structured JSON outputs & persistent memory',
    ],
    engagement: 'Custom scope',
  },
  {
    id: 'fullstack-web',
    title: 'Full-Stack Web Platforms',
    summary:
      'Production React / Next.js + FastAPI / NestJS platforms with PostgreSQL, auth, admin dashboards, payments, and analytics.',
    deliverables: [
      'Responsive accessible UI',
      'Database schema & WebSocket / REST APIs',
      'Deployment & handoff docs',
    ],
    engagement: 'Custom scope',
  },
  {
    id: 'mvp-advisory',
    title: 'AI Prototype to Production',
    summary:
      'Hardening prototypes with secret filtering, rate limiting, browser sandbox safety, LoRA/QLoRA fine-tuning, and latency optimization.',
    deliverables: [
      'Security & API-key boundary audit',
      'Model, prompt & RAG benchmarking',
      'Production reliability fixes',
    ],
    engagement: 'Hourly or milestone',
  },
] as const;

export interface KnowledgeDoc {
  id: string;
  source: string;
  sectionId: string;
  title: string;
  text: string;
}

/**
 * Generates the single-source-of-truth RAG corpus directly from the verified
 * data rendered across the UI so the Digital Twin can never drift out of sync.
 */
export function buildPortfolioKnowledgeDocs(): KnowledgeDoc[] {
  return [
    {
      id: 'profile',
      source: 'Profile & Contact',
      sectionId: 'about',
      title: 'About Raj Nakti',
      text: `${profile.name} is a ${profile.role} based in ${profile.location}. ${profile.headline} ${profile.aboutParagraphs.join(' ')} Contact email: ${profile.email}. Phone: ${profile.phone}. GitHub: ${profile.githubUrl}. LinkedIn: ${profile.linkedinUrl}. Portfolio: ${profile.portfolioUrl}.`,
    },
    ...experience.map((item) => ({
      id: `exp:${item.id}`,
      source: `Experience · ${item.company}`,
      sectionId: 'experience',
      title: `${item.role} at ${item.company}`,
      text: `${item.role} at ${item.company} (${item.duration}, ${item.type}). ${item.summary} Highlights: ${item.highlights.join(' ')} Stack: ${item.technologies.join(', ')}.`,
    })),
    ...projects.map((item) => ({
      id: `project:${item.slug}`,
      source: `Project · ${item.title}`,
      sectionId: 'projects',
      title: item.title,
      text: `${item.title} (${item.year}, ${item.status}): ${item.subtitle}. ${item.summary} Problem: ${item.problem} Architecture: ${item.architecture} Highlights: ${item.highlights.join(' ')} Technologies: ${item.technologies.join(', ')}.${item.liveUrl ? ` Live URL: ${item.liveUrl}` : ''}${item.githubUrl ? ` GitHub: ${item.githubUrl}` : ''}`,
    })),
    ...labEntries.map((item) => ({
      id: `lab:${item.id}`,
      source: `AI Lab · ${item.tag}`,
      sectionId: 'lab',
      title: item.title,
      text: `${item.title} — ${item.focus}. ${item.description} Stack: ${item.stack.join(', ')}.`,
    })),
    ...skillGroups.map((group) => ({
      id: `skills:${group.id}`,
      source: `Skills · ${group.title}`,
      sectionId: 'skills',
      title: group.title,
      text: `${group.title}: ${group.description} Skills: ${group.skills.map((s) => `${s.name} (${s.note})`).join(', ')}.`,
    })),
    {
      id: 'education',
      source: 'Education & Certifications',
      sectionId: 'education',
      title: 'Education & Certifications',
      text: `${education
        .map(
          (e) =>
            `${e.degree} from ${e.institution}, ${e.location} (${e.duration}), ${e.score}. ${e.highlights.join(' ')}`
        )
        .join(' ')} Certifications: ${certifications
        .map((c) => `${c.title} by ${c.issuer} (${c.year}) — ${c.description}`)
        .join(' ')} Hobbies: Painting (won several taluka- and college-level competitions), Sketching, Art & Craft, Swimming, Photography.`,
    },
  ];
}
