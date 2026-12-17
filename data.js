// @nodesandqueues.ai — Canonical Episode & Series Registry
const SEASONS = [
  {
    id: 'systems',
    pill: 'Systems • Scale',
    title: 'Real-World System Architecture (Days 00–30)',
    summary: 'How UPI, Swiggy, BookMyShow, Netflix, WhatsApp, and Kafka scale cleanly under massive load.',
  },
  {
    id: 'interview',
    pill: 'Interview • REC',
    title: 'Backend & AI Interview Traps (meet · interview · REC)',
    summary: 'Senior vs. junior answers with exact production trade-offs: Webhooks, Rate Limiters, Pooling, B-Tree, and RAG.',
  },
  {
    id: 'workflows',
    pill: 'AI Workflow • JSON',
    title: 'Production AI Automation & n8n Pipelines',
    summary: 'Importable n8n JSONs + Pydantic schema guardrails + HITL approval gates built for real client ROI.',
  },
];

const EPISODES = [
  {
    id: 'day-00',
    dayNum: 0,
    dayLabel: 'DAY 00',
    series: 'systems',
    pillar: 'SYSTEMS',
    mode: '3D Isometric Pan (Hinglish VO + Interactive HUD)',
    title: 'How Real Software & AI Systems Work (4-Layer Map)',
    summary: 'Why 90% of AI apps crash in production without the 4 layers: Edge Gateway, Async Queues, AI Engine, and Guardrails.',
    dmKeyword: 'START',
    cheatSheetImg: './assets/cheatsheets/day-00-4-layer-systems-map.png',
    githubUrl: 'https://github.com/nodesandqueues-ai/systems-ai-playbook/tree/main/systems/day-00-4-layer-map',
    n8nJsonUrl: '',
    episodeUrl: 'https://www.instagram.com/p/DhAyqj9hc8j/',
    takeaways: [
      'Layer 1 Edge & Gateway filters bad traffic (rate limit, auth, cache) before DB load.',
      'Layer 2 Async Queues & Idempotency decouple slow work from user-facing APIs.',
      'Layer 3 AI Engine pairs Pydantic schemas with deterministic tools and retrieval.',
      'Layer 4 Guardrails add human approval (HITL) and hard API cost caps.',
    ],
  },
  {
    id: 'day-01',
    dayNum: 1,
    dayLabel: 'DAY 01',
    series: 'systems',
    pillar: 'SYSTEMS',
    mode: '3D Isometric Pan (Hinglish VO + Interactive HUD)',
    title: 'Slow 4G, 3 Clicks, 1 Payment (Idempotency Keys + Redis Lock)',
    summary: 'How payment backends guarantee zero double charges when unstable networks trigger 3 identical checkout retries.',
    dmKeyword: 'IDEM',
    cheatSheetImg: './assets/cheatsheets/day-01-idempotency.png',
    githubUrl: 'https://github.com/nodesandqueues-ai/systems-ai-playbook/tree/main/systems/day-01-idempotency',
    n8nJsonUrl: '',
    episodeUrl: '',
    takeaways: [
      'Without an idempotency lock, 3 slow-4G retries debit ₹100 three times (₹300 loss).',
      'Client sends one unique Idempotency-Key UUID header per checkout intent.',
      'First request acquires an atomic Redis SETNX lock, charges ₹100 once, and stores the 200 OK receipt.',
      'Retries 2 and 3 hit the stored Redis key and return the cached 200 OK receipt without touching the ledger.',
    ],
  },
];
