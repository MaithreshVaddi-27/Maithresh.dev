export const MORE_PROJECTS = [
  {
    id: 'mcp-suite',
    tag: 'solo · MCP · CLI agents',
    title: 'MCP Agents Suite — SkillMap, SalaryInsights & more',
    href: 'https://github.com/MaithreshVaddi-27/MCP_SkillMap_Agent',
    body: 'Four multi-turn CLI agents on LangChain, LangGraph checkpointing, and Composio MCP: SkillMap (Tavily + JSearch), SalaryInsights (Firecrawl), CourseFinder (Tavily + YouTube), and a draft-only Gmail inbox summarizer. Each repo documents its runtime boundaries and pinned MCP dependencies.',
    stack: ['LangChain · LangGraph', 'Composio MCP', 'Gemini', 'Tavily · JSearch · Firecrawl'],
  },
  {
    id: 'home-credit-lap',
    tag: 'solo · Retell AI · voice agent',
    title: 'Home Credit LAP Voice Agent',
    href: 'https://github.com/MaithreshVaddi-27/home-credit-lap-voice-agent',
    body: 'Bilingual Hindi/English Retell AI phone agent that screens pre-approved LAP offers up to ₹75 lakh across a 7-item checklist and 4 hard stops, with 7 documented test scenarios and raw transcripts. Final credit decisions stay with humans.',
    stack: ['Retell AI', 'Prompt engineering', 'RAG context'],
  },
  {
    id: 'ai-game-dev-crew',
    tag: 'solo · CrewAI · Pygame WASM',
    title: 'AI Game Development Crew',
    href: 'https://github.com/MaithreshVaddi-27/AI-Game-Dev-Crew',
    body: 'Game Designer → Senior Python Developer → QA Reviewer turns a one-line idea into a playable 2D Pygame game, compiled to WebAssembly with pygbag (--ume_block 0 + template patch) and shared over ngrok. Auto-strips unterminated markdown code fences.',
    stack: ['CrewAI', 'Gemini', 'Pygame', 'pygbag', 'Serper'],
  },
  {
    id: 'f5-tts-podcast',
    tag: 'solo · Kaggle GPU · speech',
    title: 'F5-TTS Podcast Generator',
    href: 'https://github.com/MaithreshVaddi-27/F5-tts-podcast-generator',
    body: 'Reproducible six-step Kaggle T4 notebook for F5-TTS voice cloning with four reference emotion samples (normal, sad, anger, surprise), pinned PyTorch and Transformers versions, and a Gradio UI.',
    stack: ['F5-TTS', 'Kaggle', 'PyTorch', 'Gradio'],
  },
]

// Ordered: CiteLatch → Open Skillbook → Agentic DocuChat → Resume Crew → CareerOS-Pro
export const PROJECTS = [
  {
    id: 'citelatch',
    tag: 'lead author · verification · local-first',
    title: 'CiteLatch — Claim-Level Verification & Selective Abstention',
    href: 'https://github.com/MaithreshVaddi-27/Citelatch',
    summary:
      'Local-first 8-stage RAG that decomposes answers into atomic claims, verifies each via NLI + SHA-256/temporal audits, retries once by default, and abstains instead of guessing.',
    desc: (
      <>
        A fluent answer can still misrepresent its sources. CiteLatch routes the query, retrieves
        with <code>BGE-small</code> ONNX + BM25 (fused with reciprocal rank), breaks the answer
        into atomic claims, and checks each one against the evidence —{' '}
        <code>SUPPORTED</code> / <code>CONTRADICTED</code> / <code>NEUTRAL</code> — with SHA-256
        and temporal audits on top. If support is missing, it retries{' '}
        <b>once by default</b> (<code>max_recovery_attempts: 1</code>, config <code>1.39</code>),
        then abstains instead of guessing.
      </>
    ),
    highlight: (
      <>
        Runs locally by default — MLX, llama.cpp, or Ollama, with embedded Qdrant and MongoDB —
        with optional Gemini and web search. On the frozen 27-query <code>v1.39</code> baseline
        (Recall@8 <code>0.9583</code>), both Ollama <code>granite4.2:3b</code> (0.7632 citation
        correctness on 19/19; 15.1 s p50) and MLX <code>Llama-3.2-3B-Instruct-4bit</code>{' '}
        (1.0000 on 16/19; 10.1 s p50) matched <b>22/27</b> expected answer-or-abstain outcomes;
        Llama App <code>SmolLM3-3B</code> matched 20/27 (1.0000 on only 2/19 — 7 literal{' '}
        <code>[Segment N]</code> echoes). Verified Dec 26 (<code>62b6e9e</code>):{' '}
        <b>1,206 backend tests</b> (84.51% coverage) and <b>134 Vitest tests</b>.
      </>
    ),
    caveat:
      'Lead author (~95% of commits; 6 authors listed in CITATION.cff). Paired studies show verification costs 27–28 pp fewer delivered answers vs. plain RAG; blinded human evaluation (Q7) is still pending (0 labels collected, research validation not ready for journal claim).',
    metrics: [
      ['8 stages', '≤1 retry default · abstain'],
      ['1,206 tests', '84.51% cov · 134 Vitest'],
      ['22/27 v1.39', 'Ollama & MLX · 3/3 abstentions'],
    ],
    stack: [
      'FastAPI · Python 3.11–3.12',
      'LangGraph · LangChain',
      'React 18 · Vite 6 · TanStack Query',
      'Qdrant · MongoDB · ONNX BGE-small',
      'MCP · pytest · Vitest · k6',
    ],
  },
  {
    id: 'open-skillbook',
    tag: 'solo · agent skills · Python stdlib',
    title: 'Open Skillbook — Agent Skills with Auditors',
    href: 'https://github.com/MaithreshVaddi-27/open-skillbook',
    summary:
      'Portable v1.9.0 catalog of 68 engineering Agent Skills backed by 62 zero-dependency Python 3.10+ stdlib verification helpers, 219 playbooks, and 21 verifier-backed fixtures.',
    desc: (
      <>
        Coding agents guess instead of checking. Open Skillbook (<code>v1.9.0</code>) ships{' '}
        <b>68 portable skills</b> (<code>agentskills.io</code>) across six domains — backend, RAG,
        security, UI/UX, web, and core engineering — backed by <b>62 standalone Python 3.10+
        stdlib verification helpers</b> and <b>219 focused reference playbooks</b>. The skill
        tells the agent what to do; the auditor checks concrete invariants.
      </>
    ),
    highlight: (
      <>
        Evaluation harness includes <b>85 golden rubrics</b>, <b>177 trigger queries</b> (68/68
        positive &amp; negative coverage), <b>21 deterministic verifier-backed task fixtures</b>,
        and <b>177 unit tests</b> across 3-OS × 3-Python CI. Zero runtime dependencies so any
        harness runs auditors without installing packages.
      </>
    ),
    caveat:
      'Live activation is PASS on OpenCode & Antigravity CLI, BLOCKED on Claude Code/Codex/Droid in the audit env, and UNVERIFIED on absent CLIs; the OpenCode n=1 pilot is directional/inconclusive. The external skills.sh registry still indexes stale v1.7 (52 skills) until refreshed.',
    metrics: [
      ['68 skills', '62 stdlib Python helpers'],
      ['177 tests', '85 rubrics · 21 task fixtures'],
      ['0 runtime deps', 'v1.9.0 · 3-OS × 3-Python CI'],
    ],
    stack: ['Python 3.10+ (stdlib)', 'Agent Skills', 'GitHub Actions', 'OpenCode · Claude Code · Codex'],
  },
  {
    id: 'docuchat',
    tag: 'solo · grounding · local inference',
    title: 'Agentic DocuChat — Local LLM RAG + MCP Tools',
    href: 'https://github.com/MaithreshVaddi-27/MCP_Agentic_DocuChat',
    summary:
      'Offline PDF Q&A over Ollama, llama.cpp, MLX, or optional Gemini. One MMR retrieval pass feeds both the answer and page-level Sources panel, with a citation repair pass.',
    desc: (
      <>
        Answers questions from PDFs offline — Ollama, llama.cpp, MLX, or optional Gemini — and
        names the exact pages behind every reply. Local <code>bge-large</code> embeddings with MMR
        retrieval over ChromaDB; content-hash IDs skip re-embedding across restarts, and PDF text
        is treated as untrusted evidence, never as instructions.
      </>
    ),
    highlight: (
      <>
        An earlier planner/retriever/synthesizer graph was collapsed into one agent with dynamic
        tool routing: coordination was costing more than it added. One retrieval pass feeds both
        the answer and the Sources panel, so you check the same evidence the model used. An
        answer shipping without citations gets re-run. <b>102 unit tests</b> across 5 modules,
        DeepEval checks.
      </>
    ),
    caveat:
      'Optional web search requires Composio API configuration; when unconfigured or failing, web tools degrade cleanly to an empty list and pure-document RAG keeps running.',
    metrics: [
      ['1 retrieval pass', 'answer + page citations'],
      ['repair pass', 'uncited answers re-run before shipping'],
      ['102 tests', '5 suites · Ollama · llama.cpp · MLX'],
    ],
    stack: [
      'LangChain · LangGraph',
      'ChromaDB · SQLite',
      'Ollama · llama.cpp · MLX · Gemini',
      'Composio MCP · Tavily',
      'Gradio · DeepEval · unittest',
    ],
  },
  {
    id: 'resume-crew',
    tag: 'solo · evidence · match reports',
    title: 'Resume Crew — Evidence-Backed Match Reports',
    href: 'https://github.com/MaithreshVaddi-27/Resume_Crew',
    summary:
      'Deterministic whole-term keyword scoring plus CrewAI gap analysis that refuses to fabricate skills. Exports 9 local artifacts per run with telemetry disabled for PII safety.',
    desc: (
      <>
        Most resume tools will invent experience to please you. Resume Crew scores a resume
        against the job description with deterministic keyword coverage first, then lets CrewAI
        explain gaps — editing only what the resume and posting actually evidence. Nine
        artifacts per run, including PDF/DOCX reports and <code>run_meta.json</code>.
      </>
    ),
    highlight: (
      <>
        Runs locally on MLX-LM (Apple Silicon) or Ollama with CrewAI telemetry disabled, because
        resumes are PII. Overlap scores are labelled whole-term signals, not ATS simulation.{' '}
        <b>52 pytest functions</b> across 8 modules, Docker Compose, optional authenticated Gradio
        tunnel (<code>GRADIO_SHARE=true</code>, ngrok removed), and hardware preflight.
      </>
    ),
    caveat:
      'Deterministic overlap scores are whole-term signals, not ATS simulation or hiring recommendations. Authenticated public sharing requires both GRADIO_AUTH_USER and GRADIO_AUTH_PASS.',
    metrics: [
      ['9 artifacts', 'PDF · DOCX · MD per run'],
      ['52 tests', '8 pytest suites + coverage'],
      ['evidence-only', 'telemetry disabled by default'],
    ],
    stack: [
      'CrewAI · Python 3.12+',
      'MLX-LM · Ollama · Gemini',
      'Gradio · CLI',
      'pypdf · python-docx · fpdf2',
      'Docker · pytest',
    ],
  },
  {
    id: 'careeros-pro',
    tag: 'solo · job intelligence · deterministic',
    title: 'CareerOS-Pro — Deterministic Job Intelligence',
    href: 'https://github.com/MaithreshVaddi-27/CareerOS-Pro',
    summary:
      'Self-hosted aggregator across five job APIs plus live career-page scraping. Pure Python handles normalization, deduplication, and eligibility gates; LLMs only explain approved matches.',
    desc: (
      <>
        The same role appears on six boards under different titles and dates. CareerOS-Pro
        aggregates five job APIs (JSearch, Adzuna, Remotive, RemoteOK, Arbeitnow) plus employer
        career pages, then normalizes, deduplicates (exact{' '}
        <code>url_hash</code>, then <code>content_hash</code>), and filters — all in pure Python,
        with missing fields kept as <code>unknown</code> instead of guessed.
      </>
    ),
    highlight: (
      <>
        Eligibility stays hard rules in code; the LLM never overrides them. Rule-approved matches
        enter a LangGraph workflow where Gemini explains fit quoting the posting on{' '}
        <code>/jobs/match</code>. FastAPI, SQLAlchemy, MySQL, Qdrant, React 19 —{' '}
        <b>261 collected pytest cases</b> across 17 suites (218 <code>def test_</code> functions).
      </>
    ),
    caveat:
      'The LangGraph state machine defines a human_review interrupt, but the HTTP API does not yet expose an approval/resume workflow; treat match results as recommendations. Rate limiter and health registry are per-process in-memory.',
    metrics: [
      ['6 sources', '5 job APIs + live URL scraper'],
      ['261 cases', '17 pytest suites · ruff CI'],
      ['0 LLM parse', 'hard rules stay pure Python'],
    ],
    stack: [
      'FastAPI · Python 3.12 · SQLAlchemy',
      'React 19 · Vite 8 · Framer Motion',
      'MySQL · Qdrant',
      'LangGraph · Gemini',
      'pytest · Ruff · oxlint',
    ],
  },
]
