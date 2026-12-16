// @nodesandqueues.ai — Systems Hub Phase & Feature Flag Configuration
const HUB_CONFIG = {
  BRAND_NAME: 'Nodes & Queues',
  IG_HANDLE: '@nodesandqueues.ai',
  IG_URL: 'https://instagram.com/nodesandqueues.ai',
  GITHUB_URL: 'https://github.com/nodesandqueues-ai/systems-ai-playbook',
  HUB_URL: 'https://nodesandqueues-ai.pages.dev',

  // Phase 1 (Days 00-20): Pure Free Utility (set true at Day 21 / Day 30 milestones)
  ENABLE_WAITLIST: false,
  ENABLE_VAULT_OFFER: false,
  ENABLE_FREELANCE_CTA: false,

  WAITLIST_FORM_URL: '',      // Connect Brevo / Google Sheets Apps Script URL at Day 21
  VAULT_CHECKOUT_URL: '',     // Connect Topmate / Gumroad / Razorpay at Day 30
  FREELANCE_BOOKING_URL: '',  // Connect Cal.com / Topmate 15-min intake at Day 30

  PILLAR_LABELS: {
    SYSTEMS: 'Systems • Scale',
    INTERVIEW: 'Interview • REC',
    AI_WORKFLOW: 'AI Workflow • JSON',
    CAROUSEL: 'Carousel • Cheat Sheet',
  },
};
