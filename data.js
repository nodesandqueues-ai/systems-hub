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
];
