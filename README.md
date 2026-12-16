<div align="center">
  <a href="https://nodesandqueues-ai.pages.dev">
    <img src="./assets/brand/nodesandqueues_dp.png" alt="@nodesandqueues.ai emblem" width="116" />
  </a>

  <h1>Nodes &amp; Queues — Systems &amp; AI Workflows Hub</h1>
  <p>
    <strong>Interactive Cheat Sheets, Deep-Link Auto-DM Catalog &amp; Live Cost Calculators for Production Systems &amp; AI Agents</strong>
  </p>

  <p>
    <a href="https://nodesandqueues-ai.pages.dev">
      <img src="https://img.shields.io/badge/Live_Hub-nodesandqueues--ai.pages.dev-10B981?style=for-the-badge&logo=cloudflarepages&logoColor=white" alt="Live Hub on Cloudflare Pages" />
    </a>
    <a href="https://instagram.com/nodesandqueues.ai">
      <img src="https://img.shields.io/badge/Instagram-@nodesandqueues.ai-6366F1?style=for-the-badge&logo=instagram&logoColor=white" alt="Instagram @nodesandqueues.ai" />
    </a>
    <a href="https://github.com/nodesandqueues-ai/systems-ai-playbook">
      <img src="https://img.shields.io/badge/Companion_Code-systems--ai--playbook-0EA5E9?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Companion Playbook" />
    </a>
  </p>
</div>

---

## Featured Release — Day 00

<table>
  <tr>
    <td width="300" align="center" valign="top">
      <a href="https://nodesandqueues-ai.pages.dev/?q=START">
        <img src="./assets/cheatsheets/day-00-4-layer-systems-map.png" alt="Day 00 4-Layer Systems Map Cover" width="260" />
      </a>
    </td>
    <td valign="top">
      <h3>Day 00 · How Real Software &amp; AI Systems Work (4-Layer Map)</h3>
      <p>
        Why most AI apps crash in production when prompts talk directly to the database — and the 4-layer production stack interviewers look for:
      </p>
      <ul>
        <li><strong>Layer 1 · Edge &amp; Gateway:</strong> Rate limiters, JWT tenant auth &amp; Redis caching stop bad traffic before database load.</li>
        <li><strong>Layer 2 · Async Backend:</strong> Queues, HMAC webhooks &amp; idempotency keys eliminate timeouts and double charges.</li>
        <li><strong>Layer 3 · AI &amp; RAG Engine:</strong> Pydantic strict schemas, model routing &amp; tenant-isolated retrieval.</li>
        <li><strong>Layer 4 · Guardrails &amp; HITL:</strong> Human Slack approval gates &amp; hard token budget caps.</li>
      </ul>
      <p>
        <a href="https://www.instagram.com/p/DhAyqj9hc8j/"><strong>▶ Watch Reel on Instagram</strong></a>
        &nbsp;·&nbsp;
        <a href="https://nodesandqueues-ai.pages.dev/?q=START"><strong>🗺️ Open on Live Hub (<code>?q=START</code>)</strong></a>
        &nbsp;·&nbsp;
        <a href="https://github.com/nodesandqueues-ai/systems-ai-playbook/tree/main/systems/day-00-4-layer-map"><strong>💻 Python Simulation</strong></a>
      </p>
    </td>
  </tr>
</table>

---

## What This Hub Powers

Built as a **zero-build static web app** on **Cloudflare Pages** (`₹0/mo`, instant global edge delivery) designed specifically for Instagram Reels **QuickDM / Auto-DM** deep-linking:

* **Deep-Link DM Filtering (`?q=KEYWORD`):** Commenting a keyword like `START` triggers an Auto-DM link (`https://nodesandqueues-ai.pages.dev/?q=START`) that pre-filters directly to that Reel's visual cheat sheet, takeaways, and code repo.
* **Interactive LLM Model Router Savings Estimator:** Live slider tool calculating monthly API spend saved by routing simple classification/tagging tasks to faster mini/flash tiers.
* **Three Core Engineering Tracks:**
  * `Systems • Scale` — UPI, Swiggy, BookMyShow, Netflix, WhatsApp & Kafka internals.
  * `Interview • REC` — Senior vs. junior production trade-offs (Webhooks, Rate Limiters, Pooling, B-Tree, RAG).
  * `AI Workflow • JSON` — Importable n8n JSONs, Pydantic guardrails & HITL approval patterns.
* **Zoomable High-Res Cheat Sheets:** Every card includes the clean `3:4` studio blueprint modal (`Esc` or click to close).

---

## How the Funnel Connects

```mermaid
flowchart LR
    A["Instagram Reel (@nodesandqueues.ai)"] -->|Comment Keyword e.g. START| B["QuickDM Auto-DM Button"]
    B -->|?q=START| C["Cloudflare Pages Hub (nodesandqueues-ai.pages.dev)"]
    C --> D["3:4 Blueprint Zoom + Takeaways"]
    C --> E["GitHub Playbook (Python + n8n JSONs)"]
```

---

## Architecture & Repository Layout

```text
systems-hub/
├── index.html                          # Static shell, LLM Router calculator & modal markup
├── styles.css                          # Dark engineering-studio UI theme (#0B0F17 obsidian)
├── config.js                           # Brand links & Day 21/30 phase switches
├── data.js                             # Tracks (SEASONS) + Episode metadata (EPISODES)
├── app.js                              # Filtering, ?q= Auto-DM query parser & calculator logic
├── validate_hub.mjs                    # Pre-deploy integrity & asset path checker
└── assets/
    ├── brand/nodesandqueues_dp.png     # Studio monogram avatar
    └── cheatsheets/                    # Episode 3:4 visual cheat-sheet PNGs
```

### Phase Switches (`config.js`)

The hub intentionally runs cleanly with zero paywalls during **Days 00–20** (`ENABLE_WAITLIST: false`, `ENABLE_VAULT_OFFER: false`, `ENABLE_FREELANCE_CTA: false`), unlocking waitlist and digital workflow vault banners cleanly via `config.js` at Days 21 and 30.

---

## Local Preview & Validation

Check schema integrity, unique `dmKeyword` triggers, and asset paths before pushing:

```bash
node validate_hub.mjs
```

Serve locally with any static file server (zero npm dependencies or build step required):

```bash
npx serve .
```

---

<div align="center">
  Built for engineers &amp; AI workflow builders who prefer real architectures over hype ·
  <a href="https://instagram.com/nodesandqueues.ai">@nodesandqueues.ai</a>
</div>
