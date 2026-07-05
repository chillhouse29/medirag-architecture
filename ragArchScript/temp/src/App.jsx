import { useState } from "react";

const COLORS = {
  danger:    "#ef4444",
  warning:   "#f59e0b",
  purple:    "#8b5cf6",
  blue:      "#3b82f6",
  cyan:      "#06b6d4",
  green:     "#10b981",
  teal:      "#14b8a6",
  indigo:    "#6366f1",
  pink:      "#ec4899",
  orange:    "#f97316",
  gray:      "#6b7280",
  dark:      "#0f172a",
  card:      "#1e293b",
  border:    "#334155",
  text:      "#f1f5f9",
  muted:     "#94a3b8",
};

const Badge = ({ text, color, small }) => (
  <span style={{
    background: color + "22",
    border: `1px solid ${color}55`,
    color: color,
    borderRadius: 6,
    padding: small ? "2px 8px" : "3px 10px",
    fontSize: small ? 10 : 11,
    fontWeight: 600,
    letterSpacing: 0.3,
    whiteSpace: "nowrap",
  }}>{text}</span>
);

const SectionTitle = ({ icon, title, sub, color }) => (
  <div style={{ marginBottom: 16 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
      <span style={{ fontSize: 18 }}>{icon}</span>
      <span style={{ color, fontWeight: 800, fontSize: 15, letterSpacing: 0.5 }}>{title}</span>
    </div>
    {sub && <div style={{ color: COLORS.muted, fontSize: 11, marginLeft: 26 }}>{sub}</div>}
  </div>
);

const InfoCard = ({ title, items, color, icon, badges }) => {
  const [open, setOpen] = useState(false);
  return (
    <div
      onClick={() => setOpen(o => !o)}
      style={{
        background: COLORS.card,
        border: `1px solid ${open ? color : COLORS.border}`,
        borderRadius: 10,
        padding: "10px 14px",
        cursor: "pointer",
        transition: "all 0.2s",
        marginBottom: 8,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 15 }}>{icon}</span>
          <span style={{ color: COLORS.text, fontWeight: 700, fontSize: 13 }}>{title}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          {badges && badges.map((b, i) => <Badge key={i} text={b.text} color={b.color} small />)}
          <span style={{ color: COLORS.muted, fontSize: 12 }}>{open ? "▲" : "▼"}</span>
        </div>
      </div>
      {open && (
        <div style={{ marginTop: 10, paddingTop: 10, borderTop: `1px solid ${COLORS.border}` }}>
          {items.map((item, i) => (
            <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6, alignItems: "flex-start" }}>
              <span style={{ color, fontSize: 10, marginTop: 3, flexShrink: 0 }}>◆</span>
              <span style={{ color: COLORS.muted, fontSize: 12, lineHeight: 1.5 }}>{item}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const FlowStep = ({ num, label, sub, color, highlight }) => (
  <div style={{
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "8px 12px",
    background: highlight ? color + "18" : "transparent",
    border: `1px solid ${highlight ? color + "55" : COLORS.border}`,
    borderRadius: 8,
    marginBottom: 5,
  }}>
    <div style={{
      width: 22, height: 22, borderRadius: "50%",
      background: color + "33", border: `2px solid ${color}`,
      display: "flex", alignItems: "center", justifyContent: "center",
      color, fontSize: 10, fontWeight: 800, flexShrink: 0,
    }}>{num}</div>
    <div>
      <div style={{ color: COLORS.text, fontWeight: 600, fontSize: 12 }}>{label}</div>
      {sub && <div style={{ color: COLORS.muted, fontSize: 10.5 }}>{sub}</div>}
    </div>
  </div>
);

const MetricBig = ({ value, label, sub, color }) => (
  <div style={{
    background: COLORS.card,
    border: `1px solid ${color}44`,
    borderRadius: 10,
    padding: "14px 10px",
    textAlign: "center",
    flex: 1,
  }}>
    <div style={{ color, fontSize: 24, fontWeight: 900, lineHeight: 1 }}>{value}</div>
    <div style={{ color: COLORS.text, fontSize: 11, fontWeight: 700, marginTop: 4 }}>{label}</div>
    {sub && <div style={{ color: COLORS.muted, fontSize: 10, marginTop: 2 }}>{sub}</div>}
  </div>
);

const ServicePill = ({ name, role, color, free }) => (
  <div style={{
    background: COLORS.card,
    border: `1px solid ${color}44`,
    borderRadius: 8,
    padding: "8px 12px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  }}>
    <div>
      <span style={{ color: COLORS.text, fontWeight: 700, fontSize: 12 }}>{name}</span>
      <span style={{ color: COLORS.muted, fontSize: 11, marginLeft: 8 }}>{role}</span>
    </div>
    {free && <Badge text="FREE" color={COLORS.green} small />}
  </div>
);

const Arrow = ({ label, color }) => (
  <div style={{
    display: "flex", alignItems: "center", justifyContent: "center",
    margin: "3px 0", gap: 6,
  }}>
    <div style={{ width: 1, height: 18, background: color || COLORS.border, margin: "0 auto" }} />
    {label && <span style={{ color: COLORS.muted, fontSize: 10 }}>{label}</span>}
  </div>
);

export default function MediRAGArchitecture() {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview",   label: "🏗️ Full Architecture" },
    { id: "ingestion",  label: "📥 Ingestion Pipeline" },
    { id: "query",      label: "🔍 Query Pipeline" },
    { id: "eval",       label: "📊 Evaluation & Ops" },
    { id: "deploy",     label: "🚀 Deployment" },
  ];

  return (
    <div style={{
      background: COLORS.dark, minHeight: "100vh",
      fontFamily: "'Inter', -apple-system, sans-serif",
      color: COLORS.text, padding: "0 0 40px 0",
    }}>

      {/* ── Header ─────────────────────────────────── */}
      <div style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1a1040 50%, #0f172a 100%)",
        borderBottom: `1px solid ${COLORS.border}`,
        padding: "32px 32px 24px",
        textAlign: "center",
      }}>
        <div style={{ fontSize: 13, color: COLORS.purple, fontWeight: 700, letterSpacing: 3, marginBottom: 12 }}>
          ENTERPRISE MEDICAL RAG SYSTEM
        </div>
        <h1 style={{
          fontSize: 38, fontWeight: 900, margin: "0 0 8px",
          background: "linear-gradient(135deg, #a78bfa, #60a5fa, #34d399)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>
          MediRAG Pro 🩺
        </h1>
        <p style={{ color: COLORS.muted, fontSize: 14, margin: "0 0 20px", maxWidth: 600, marginLeft: "auto", marginRight: "auto" }}>
          Production-grade Medical Knowledge Assistant — Hybrid Retrieval · Cross-Encoder Reranking ·
          Safety Guardrails · LLM-as-Judge Evaluation · Zero-Cost Free Deployment
        </p>

        {/* Metric strip */}
        <div style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap" }}>
          {[
            ["0.87", "Faithfulness", COLORS.green],
            ["0.83", "Recall@5", COLORS.blue],
            ["+17%", "vs Dense-only", COLORS.cyan],
            ["38%", "Cache Hit Rate", COLORS.purple],
            ["~1.8s", "Cold Latency", COLORS.orange],
            ["~50ms", "Cache Hit", COLORS.teal],
            ["82", "Tests Passing", COLORS.indigo],
            ["$0", "Free Tier Cost", COLORS.green],
          ].map(([v, l, c]) => (
            <div key={l} style={{
              background: c + "18", border: `1px solid ${c}44`,
              borderRadius: 8, padding: "6px 14px", textAlign: "center",
            }}>
              <div style={{ color: c, fontWeight: 900, fontSize: 16 }}>{v}</div>
              <div style={{ color: COLORS.muted, fontSize: 10, marginTop: 1 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Tab bar ─────────────────────────────────── */}
      <div style={{
        display: "flex", overflowX: "auto",
        borderBottom: `1px solid ${COLORS.border}`,
        background: "#0f172a", padding: "0 24px",
      }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
            background: "none", border: "none", cursor: "pointer",
            color: activeTab === t.id ? COLORS.purple : COLORS.muted,
            fontWeight: activeTab === t.id ? 700 : 500,
            borderBottom: activeTab === t.id ? `2px solid ${COLORS.purple}` : "2px solid transparent",
            padding: "14px 18px", fontSize: 13, whiteSpace: "nowrap",
            transition: "all 0.2s",
          }}>{t.label}</button>
        ))}
      </div>

      <div style={{ padding: "28px 24px", maxWidth: 1200, margin: "0 auto" }}>

        {/* ══════════════════════════════════════════════════════════════
            TAB 1 — FULL ARCHITECTURE OVERVIEW
        ══════════════════════════════════════════════════════════════ */}
        {activeTab === "overview" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20, marginBottom: 24 }}>

              {/* Column 1: User + API + Guardrails */}
              <div>
                <SectionTitle icon="👤" title="CLIENT LAYER" color={COLORS.blue} />
                <div style={{ background: COLORS.card, border: `1px solid ${COLORS.blue}44`, borderRadius: 12, padding: 14, marginBottom: 12 }}>
                  <div style={{ color: COLORS.blue, fontWeight: 700, fontSize: 12, marginBottom: 8 }}>Streamlit UI</div>
                  {["Chat interface with citations", "Source expander with confidence", "👍 Feedback buttons", "Session management", "Document upload via sidebar", "Live health indicator"].map((f, i) => (
                    <div key={i} style={{ color: COLORS.muted, fontSize: 11, marginBottom: 3 }}>· {f}</div>
                  ))}
                  <div style={{ marginTop: 8, display: "flex", gap: 6, flexWrap: "wrap" }}>
                    <Badge text="Streamlit 1.41" color={COLORS.blue} small />
                    <Badge text=":8501" color={COLORS.gray} small />
                  </div>
                </div>

                <Arrow />
                <SectionTitle icon="⚡" title="API GATEWAY" color={COLORS.indigo} sub="FastAPI + Uvicorn ASGI" />
                <div style={{ background: COLORS.card, border: `1px solid ${COLORS.indigo}44`, borderRadius: 12, padding: 14, marginBottom: 12 }}>
                  {[
                    ["POST /api/v1/chat", "20/min rate limit", COLORS.indigo],
                    ["POST /api/v1/ingest", "5/min rate limit", COLORS.orange],
                    ["POST /api/v1/feedback", "DB write", COLORS.green],
                    ["GET /health", "4 component checks", COLORS.teal],
                    ["GET /metrics", "Prometheus scrape", COLORS.cyan],
                  ].map(([route, desc, c]) => (
                    <div key={route} style={{ marginBottom: 7 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <code style={{ color: c, fontSize: 11, fontWeight: 700 }}>{route}</code>
                        <span style={{ color: COLORS.muted, fontSize: 10 }}>{desc}</span>
                      </div>
                    </div>
                  ))}
                  <div style={{ marginTop: 8, borderTop: `1px solid ${COLORS.border}`, paddingTop: 8 }}>
                    <div style={{ color: COLORS.muted, fontSize: 10.5, marginBottom: 4 }}>Middleware (auto on every request):</div>
                    {["slowapi rate limiting (per-IP)", "Prometheus metrics observer", "structlog HTTP event emitter", "CORS (CORS_ORIGINS env-driven)"].map((m, i) => (
                      <div key={i} style={{ color: COLORS.muted, fontSize: 10.5, marginBottom: 2 }}>• {m}</div>
                    ))}
                  </div>
                </div>

                <Arrow />
                <SectionTitle icon="🛡️" title="SAFETY GUARDRAILS" color={COLORS.danger} sub="Pre-retrieval — runs first, always" />
                <div style={{ background: COLORS.card, border: `1px solid ${COLORS.danger}44`, borderRadius: 12, padding: 14 }}>
                  <div style={{ color: COLORS.danger, fontWeight: 700, fontSize: 12, marginBottom: 8 }}>Emergency Detection</div>
                  {["frozenset O(1) keyword lookup — 30+ crisis terms", "8 compiled regex patterns for indirect phrasing", "Hardcoded crisis response — never LLM-generated", "Prometheus counter: medirag_emergency_queries_total", "Bypasses entire RAG pipeline on trigger"].map((f, i) => (
                    <div key={i} style={{ color: COLORS.muted, fontSize: 11, marginBottom: 4 }}>◆ {f}</div>
                  ))}
                  <div style={{ marginTop: 10, borderTop: `1px solid ${COLORS.border}`, paddingTop: 8 }}>
                    <div style={{ color: COLORS.warning, fontWeight: 700, fontSize: 12, marginBottom: 6 }}>Injection Filter</div>
                    {["10 compiled regex patterns", "Blocks: ignore instructions, DAN, <system> tags", "MAX_EFFECTIVE_QUERY_LENGTH = 1500 chars", "Returns rejection on match — no LLM call"].map((f, i) => (
                      <div key={i} style={{ color: COLORS.muted, fontSize: 11, marginBottom: 3 }}>◆ {f}</div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Column 2: Retrieval pipeline */}
              <div>
                <SectionTitle icon="🔍" title="QUERY PIPELINE" color={COLORS.cyan} sub="12-step orchestration" />

                <div style={{ background: COLORS.card, border: `1px solid ${COLORS.purple}44`, borderRadius: 12, padding: 14, marginBottom: 10 }}>
                  <div style={{ color: COLORS.purple, fontWeight: 700, fontSize: 12, marginBottom: 8 }}>⚡ Semantic Cache</div>
                  <div style={{ color: COLORS.muted, fontSize: 11, marginBottom: 4 }}>BGE embed query → cosine scan → return if ≥ 0.92</div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    <Badge text="diskcache" color={COLORS.purple} small />
                    <Badge text="~38% hit rate" color={COLORS.green} small />
                    <Badge text="~50ms on hit" color={COLORS.cyan} small />
                    <Badge text="Threshold: 0.92" color={COLORS.purple} small />
                  </div>
                </div>

                <div style={{ background: COLORS.card, border: `1px solid ${COLORS.blue}44`, borderRadius: 12, padding: 14, marginBottom: 10 }}>
                  <div style={{ color: COLORS.blue, fontWeight: 700, fontSize: 12, marginBottom: 8 }}>🧠 BGE Embedder</div>
                  <div style={{ color: COLORS.muted, fontSize: 11, marginBottom: 6 }}>
                    <strong style={{ color: COLORS.text }}>BAAI/bge-small-en-v1.5</strong> — 384-dim, L2-normalised
                  </div>
                  {["Query prefix: 'Represent this sentence for searching...'", "Asymmetric retrieval — prefix required", "Singleton pattern (thread-safe), loads once", "MTEB Retrieval: 51.7 vs all-MiniLM 41.0 (+26%)"].map((f, i) => (
                    <div key={i} style={{ color: COLORS.muted, fontSize: 11, marginBottom: 3 }}>◆ {f}</div>
                  ))}
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 10 }}>
                  <div style={{ background: COLORS.card, border: `1px solid ${COLORS.teal}44`, borderRadius: 12, padding: 12 }}>
                    <div style={{ color: COLORS.teal, fontWeight: 700, fontSize: 12, marginBottom: 6 }}>🗄️ Dense Retrieval</div>
                    <div style={{ color: COLORS.muted, fontSize: 10.5 }}>Qdrant HNSW<br />Top-20 by cosine<br />~12ms</div>
                    <div style={{ marginTop: 6 }}><Badge text="O(log N)" color={COLORS.teal} small /></div>
                  </div>
                  <div style={{ background: COLORS.card, border: `1px solid ${COLORS.orange}44`, borderRadius: 12, padding: 12 }}>
                    <div style={{ color: COLORS.orange, fontWeight: 700, fontSize: 12, marginBottom: 6 }}>📝 Sparse (BM25)</div>
                    <div style={{ color: COLORS.muted, fontSize: 10.5 }}>rank_bm25 OKapi<br />Top-20 by score<br />~8ms</div>
                    <div style={{ marginTop: 6 }}><Badge text="In-memory" color={COLORS.orange} small /></div>
                  </div>
                </div>

                <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cyan}55`, borderRadius: 12, padding: 14, marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <div style={{ color: COLORS.cyan, fontWeight: 700, fontSize: 12 }}>🔀 RRF Fusion</div>
                    <Badge text="k=60 (Cormack 2009)" color={COLORS.cyan} small />
                  </div>
                  <div style={{ color: COLORS.muted, fontSize: 11, marginBottom: 4 }}>
                    score(d) = Σ 1/(60 + rank_i) across both lists
                  </div>
                  {["No scale mismatch — rank positions only", "Double-boosted chunks appear in both lists", "Deduplicated union — 40 → ≤20 unique", "Recall@5: Dense 0.71 → Hybrid 0.83 (+17%)"].map((f, i) => (
                    <div key={i} style={{ color: COLORS.muted, fontSize: 11, marginBottom: 3 }}>◆ {f}</div>
                  ))}
                </div>

                <div style={{ background: COLORS.card, border: `1px solid ${COLORS.indigo}44`, borderRadius: 12, padding: 14, marginBottom: 10 }}>
                  <div style={{ color: COLORS.indigo, fontWeight: 700, fontSize: 12, marginBottom: 8 }}>📦 Parent Expansion</div>
                  {["Child chunk ID → dict O(1) lookup", "Swap 256-token child → 1024-token parent text", "Deduplicate by parent_id (multiple children → one parent)", "LLM receives full context, not a fragment"].map((f, i) => (
                    <div key={i} style={{ color: COLORS.muted, fontSize: 11, marginBottom: 3 }}>◆ {f}</div>
                  ))}
                </div>

                <div style={{ background: COLORS.card, border: `1px solid ${COLORS.pink}55`, borderRadius: 12, padding: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <div style={{ color: COLORS.pink, fontWeight: 700, fontSize: 12 }}>🎯 Cross-Encoder Reranker</div>
                    <Badge text="~180ms CPU" color={COLORS.pink} small />
                  </div>
                  <div style={{ color: COLORS.muted, fontSize: 11, marginBottom: 4 }}>
                    <strong style={{ color: COLORS.text }}>BAAI/bge-reranker-base</strong> (278M params)
                  </div>
                  {["[CLS] query [SEP] passage — full joint attention", "20 candidates → top-5 selected", "Sigmoid normalisation: logit → [0,1] confidence", "Bi-encoder retrieves broad, cross-encoder selects precise"].map((f, i) => (
                    <div key={i} style={{ color: COLORS.muted, fontSize: 11, marginBottom: 3 }}>◆ {f}</div>
                  ))}
                </div>
              </div>

              {/* Column 3: Generation + Storage + Observability */}
              <div>
                <SectionTitle icon="🤖" title="GENERATION LAYER" color={COLORS.green} />

                <div style={{ background: COLORS.card, border: `1px solid ${COLORS.blue}44`, borderRadius: 12, padding: 14, marginBottom: 10 }}>
                  <div style={{ color: COLORS.blue, fontWeight: 700, fontSize: 12, marginBottom: 8 }}>💬 Session Memory</div>
                  <div style={{ color: COLORS.muted, fontSize: 11, marginBottom: 4 }}>PostgreSQL-backed, persistent across restarts</div>
                  {["MAX_HISTORY_TURNS = 6 (12 rows, bounded)", "Ordered ASC subquery pattern", "Failure-tolerant: DB down → continues without history", "Format: User: ... \\nAssistant: ..."].map((f, i) => (
                    <div key={i} style={{ color: COLORS.muted, fontSize: 11, marginBottom: 3 }}>◆ {f}</div>
                  ))}
                </div>

                <div style={{ background: COLORS.card, border: `1px solid ${COLORS.green}55`, borderRadius: 12, padding: 14, marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <div style={{ color: COLORS.green, fontWeight: 700, fontSize: 12 }}>⚡ Groq LLM</div>
                    <div style={{ display: "flex", gap: 4 }}>
                      <Badge text="Llama 3.3 70B" color={COLORS.green} small />
                      <Badge text="FREE" color={COLORS.green} small />
                    </div>
                  </div>
                  <div style={{ color: COLORS.muted, fontSize: 11, marginBottom: 6 }}>
                    Temperature: 0.0 · Max tokens: 1024
                  </div>
                  {["System prompt: 6 rules — cite all claims, refuse if absent", "Inline citations: [Source: file.pdf, p.N]", "Retry: exp. backoff on 429/503 (3 attempts)", "Medical disclaimer appended to every response"].map((f, i) => (
                    <div key={i} style={{ color: COLORS.muted, fontSize: 11, marginBottom: 3 }}>◆ {f}</div>
                  ))}
                  <div style={{ marginTop: 8, color: COLORS.muted, fontSize: 10.5 }}>
                    Confidence = sigmoid(top_reranker_logit) → [0,1]
                  </div>
                </div>

                <SectionTitle icon="🗄️" title="STORAGE LAYER" color={COLORS.teal} sub="Three stores, each with a purpose" />

                <div style={{ background: COLORS.card, border: `1px solid ${COLORS.teal}44`, borderRadius: 12, padding: 14, marginBottom: 10 }}>
                  {[
                    { name: "Qdrant", role: "384-dim HNSW vectors + metadata payload", color: COLORS.teal, detail: "Filterable · Mutable · No dangerous deserialization · source_file filter at graph level" },
                    { name: "PostgreSQL", role: "Sessions + Feedback + Document registry", color: COLORS.blue, detail: "chat_sessions · feedback · documents · init_db.sql schema" },
                    { name: "BM25 Index", role: "Sparse keyword index on disk", color: COLORS.orange, detail: "data/bm25_index.pkl · full rebuild on ingest · negative score fix applied" },
                    { name: "Parent Store", role: "1024-token context chunks", color: COLORS.indigo, detail: "data/parent_chunks.pkl · dict[chunk_id→ParentChunk] · O(1) lookup" },
                    { name: "Semantic Cache", role: "Query embedding → answer pairs", color: COLORS.purple, detail: "data/semantic_cache/ · diskcache · LRU eviction at 1GB" },
                  ].map((s) => (
                    <div key={s.name} style={{ marginBottom: 8, padding: "8px 10px", background: "#0f172a", borderRadius: 8, border: `1px solid ${s.color}33` }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                        <span style={{ color: s.color, fontWeight: 700, fontSize: 12 }}>{s.name}</span>
                        <span style={{ color: COLORS.muted, fontSize: 10 }}>{s.role}</span>
                      </div>
                      <div style={{ color: COLORS.muted, fontSize: 10.5 }}>{s.detail}</div>
                    </div>
                  ))}
                </div>

                <SectionTitle icon="📡" title="OBSERVABILITY" color={COLORS.cyan} />
                <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cyan}44`, borderRadius: 12, padding: 14 }}>
                  {[
                    ["structlog", "JSON in prod, colored console in dev · named events"],
                    ["Prometheus", "4 custom metrics · /metrics endpoint · Grafana ready"],
                    ["LangSmith", "LLM traces when LANGCHAIN_TRACING_V2=true · free tier"],
                    ["Grafana", "docker-compose.monitoring.yml · auto-provisioned dashboards"],
                  ].map(([tool, desc]) => (
                    <div key={tool} style={{ display: "flex", gap: 10, marginBottom: 8, alignItems: "flex-start" }}>
                      <span style={{ color: COLORS.cyan, fontWeight: 700, fontSize: 12, minWidth: 80 }}>{tool}</span>
                      <span style={{ color: COLORS.muted, fontSize: 11 }}>{desc}</span>
                    </div>
                  ))}
                  <div style={{ marginTop: 8, borderTop: `1px solid ${COLORS.border}`, paddingTop: 8 }}>
                    <div style={{ color: COLORS.muted, fontSize: 11, marginBottom: 4 }}>Prometheus counters:</div>
                    {["medirag_requests_total {endpoint, method, status}", "medirag_request_latency_seconds histogram (7 buckets)", "medirag_cache_hits_total", "medirag_emergency_queries_total"].map((m, i) => (
                      <code key={i} style={{ display: "block", color: COLORS.cyan, fontSize: 10.5, marginBottom: 3 }}>{m}</code>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom: CI/CD strip */}
            <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 16 }}>
              <div style={{ color: COLORS.text, fontWeight: 700, fontSize: 13, marginBottom: 12 }}>🔧 DevOps & Quality</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
                {[
                  { title: "GitHub Actions CI", items: ["Lint: ruff check", "Format: ruff format", "Types: mypy", "Tests: pytest 82 tests", "Security: TruffleHog + pip-audit", "Docker: build + Trivy scan"], color: COLORS.indigo },
                  { title: "pre-commit Hooks", items: ["ruff lint + fix", "ruff format", "detect-secrets", "trailing whitespace", "check yaml/json/toml", "check-added-large-files"], color: COLORS.purple },
                  { title: "Testing", items: ["82 tests, 4 phases", "All external deps mocked", "pytest + httpx", "pytest-asyncio", "tmp_path injection", "Coverage ≥ 70% enforced"], color: COLORS.green },
                  { title: "Docker", items: ["Multi-stage build", "Non-root user (appuser)", ".dockerignore 20+ entries", "Health checks on all services", "docker-compose.vps.yml override", "Dockerfile.spaces for HF"], color: COLORS.blue },
                  { title: "Code Quality", items: ["pyproject.toml config", "Makefile 15 commands", "pydantic-settings config", "Type hints throughout", "CHANGELOG.md (semver)", "SECURITY.md + CONTRIBUTING.md"], color: COLORS.teal },
                ].map(({ title, items, color }) => (
                  <div key={title} style={{ background: "#0f172a", borderRadius: 8, padding: 12, border: `1px solid ${color}33` }}>
                    <div style={{ color, fontWeight: 700, fontSize: 12, marginBottom: 8 }}>{title}</div>
                    {items.map((item, i) => <div key={i} style={{ color: COLORS.muted, fontSize: 10.5, marginBottom: 3 }}>· {item}</div>)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            TAB 2 — INGESTION PIPELINE
        ══════════════════════════════════════════════════════════════ */}
        {activeTab === "ingestion" && (
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <h2 style={{ color: COLORS.text, fontSize: 22, fontWeight: 800, marginBottom: 6 }}>📥 Document Ingestion Pipeline</h2>
              <p style={{ color: COLORS.muted, fontSize: 13 }}>
                7-step idempotent pipeline — same document ingested twice produces identical state
              </p>
            </div>

            {[
              { step: "HTTP Upload", icon: "⬆️", color: COLORS.blue, sub: "POST /api/v1/ingest (multipart/form-data, max 50MB)",
                details: ["Extension: .pdf or .docx only", "Filename sanitised: Path(name).name strips path traversal", "Written to tempfile, deleted after pipeline completes", "Rate limited: 5 requests/min per IP"] },
              { step: "Idempotent Cleanup", icon: "🗑️", color: COLORS.orange, sub: "Delete existing data before re-indexing",
                details: ["QdrantStore.delete_by_source(filename) — FilterSelector", "BM25Store.remove_by_source(filename) — filter corpus lists", "ParentStore.remove_by_source(filename) — filter dict", "Re-ingesting same file never accumulates duplicates"] },
              { step: "Document Loading", icon: "📄", color: COLORS.cyan, sub: "Two-library strategy for text + tables",
                details: ["pymupdf4llm.to_markdown(page_chunks=True) → Markdown-preserving text per page", "pdfplumber.open() → geometric table detection, _serialize_table() → | Markdown |", "Table columns: | Drug | Dose | → serialized inline after page text", "section = first '# heading' found on each page → chunk metadata"] },
              { step: "Parent-Child Chunking", icon: "✂️", color: COLORS.purple, sub: "Two sizes: precision (256 tokens) + context (1024 tokens)",
                details: ["Parents: ~1024 tokens, page-boundary-aware grouping with tables appended inline", "Children: ~256 tokens, sentence-aware split on r'(?<=[.!?])\\s+(?=[A-Z])'", "32-token overlap prevents context loss at boundaries", "Table rows (| + ---) → ChunkType.TABLE, never further split", "Chunk ID = MD5(source_file:page:text[:100]) — deterministic, stable"] },
              { step: "BGE Batch Embedding", icon: "🧠", color: COLORS.blue, sub: "BAAI/bge-small-en-v1.5 · 384-dim · documents only (no prefix)",
                details: ["batch_size=64 chunks per forward pass", "normalize_embeddings=True → L2 normalized vectors", "show_progress_bar when N > 100 chunks", "Embedding stored on ChildChunk.embedding before storage"] },
              { step: "Qdrant Upsert", icon: "🗄️", color: COLORS.teal, sub: "Dense vector storage with full metadata payload",
                details: ["Point ID = abs(hash(chunk_id)) % 2^63 — deterministic uint64", "Payload: chunk_id, parent_id, text, source_file, page, section, chunk_type", "Batch upsert: 256 points per HTTP request → ceil(N/256) calls", "Uses existing collection (created on startup if absent)"] },
              { step: "BM25 + Parent Store", icon: "💾", color: COLORS.indigo, sub: "Sparse index + context store persisted to disk",
                details: ["BM25: tokenise(text.lower().split()), append to corpus, rebuild BM25Okapi, pickle.dump", "Deduplicates by chunk_id — idempotent even without pre-cleanup step", "Parent: dict update {chunk_id: ParentChunk}, pickle.dump to parent_chunks.pkl", "Returns: {chunks_created: N, tables_extracted: M, status: success}"] },
            ].map((s, idx) => (
              <div key={s.step}>
                <div style={{ background: COLORS.card, border: `1px solid ${s.color}44`, borderRadius: 12, padding: 16, display: "flex", gap: 16 }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: 50 }}>
                    <div style={{ width: 40, height: 40, borderRadius: "50%", background: s.color + "22", border: `2px solid ${s.color}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{s.icon}</div>
                    <div style={{ color: s.color, fontWeight: 900, fontSize: 11, marginTop: 4 }}>Step {idx + 1}</div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: s.color, fontWeight: 800, fontSize: 15, marginBottom: 3 }}>{s.step}</div>
                    <div style={{ color: COLORS.muted, fontSize: 12, marginBottom: 10, fontStyle: "italic" }}>{s.sub}</div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4px 16px" }}>
                      {s.details.map((d, i) => <div key={i} style={{ color: COLORS.muted, fontSize: 11.5 }}>◆ {d}</div>)}
                    </div>
                  </div>
                </div>
                {idx < 6 && <div style={{ display: "flex", justifyContent: "center", margin: "8px 0" }}>
                  <div style={{ width: 2, height: 24, background: `linear-gradient(${s.color}, ${[COLORS.orange, COLORS.cyan, COLORS.purple, COLORS.blue, COLORS.teal, COLORS.indigo][idx]})`, borderRadius: 2 }} />
                </div>}
              </div>
            ))}
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            TAB 3 — QUERY PIPELINE
        ══════════════════════════════════════════════════════════════ */}
        {activeTab === "query" && (
          <div style={{ maxWidth: 900, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <h2 style={{ color: COLORS.text, fontSize: 22, fontWeight: 800, marginBottom: 6 }}>🔍 12-Step Query Pipeline</h2>
              <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
                <Badge text="Cold: ~1.8s" color={COLORS.orange} />
                <Badge text="Cache hit: ~50ms" color={COLORS.green} />
                <Badge text="LLM = 60% of latency" color={COLORS.red} />
                <Badge text="Cache eliminates LLM on 38% of queries" color={COLORS.cyan} />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[
                { n: 1, label: "Emergency Guard", ms: "~0.5ms", color: COLORS.danger,
                  detail: "frozenset.__contains__ O(1) on 30+ crisis keywords + 8 regex patterns. Hit → hardcoded crisis response with 112/988 numbers, Prometheus.inc(), return — pipeline stops.", exit: "🚨 Crisis → STOP + hardcoded safe response" },
                { n: 2, label: "Injection Sanitization", ms: "~0.5ms", color: COLORS.warning,
                  detail: "10 compiled regex patterns: 'ignore previous', 'DAN mode', '<system>' tags, 'pretend you are'. Truncates query to 1500 chars. Returns (False, rejection_msg) on match.", exit: "🚫 Injection → STOP + rejection message" },
                { n: 3, label: "Semantic Cache Lookup", ms: "~50ms", color: COLORS.purple,
                  detail: "BGE embed query (with prefix). Linear cosine scan over diskcache entries. If max_score ≥ 0.92 → return cached {answer, sources, confidence}. CACHE_HITS.inc().", exit: "⚡ HIT → return cached answer + cache_hit=True" },
                { n: 4, label: "Query Embedding", ms: "~45ms", color: COLORS.blue,
                  detail: "BGE prefix prepended: 'Represent this sentence for searching relevant passages:'. encode() → 384-dim L2-normalized vector. Shared with Step 3 embedding (optimization opportunity).", exit: "→ 384-dim float vector" },
                { n: 5, label: "Dense Retrieval (Qdrant)", ms: "~12ms", color: COLORS.teal,
                  detail: "HNSW ANN search, O(log N). Optional source_filter applied at graph level via FieldCondition. Returns top-20 RetrievedChunk with cosine scores, retrieval_method='dense'.", exit: "→ 20 RetrievedChunks (dense)" },
                { n: 6, label: "Sparse Retrieval (BM25)", ms: "~8ms", color: COLORS.orange,
                  detail: "tokenise(query.lower()). BM25Okapi.get_scores() → ndarray. Min-max normalisation (handles negative IDF scores on small corpora — real bug fixed). Top-20 returned.", exit: "→ 20 RetrievedChunks (bm25)" },
                { n: 7, label: "RRF Fusion", ms: "<1ms", color: COLORS.cyan,
                  detail: "reciprocal_rank_fusion(dense, bm25, top_k=20). Score = Σ 1/(60+rank). Chunks in both lists double-boosted. Deduplicated union. Normalised to [0,1]. method='hybrid'.", exit: "→ ≤20 deduplicated RRF-scored chunks" },
                { n: 8, label: "Parent Expansion", ms: "~1ms", color: COLORS.indigo,
                  detail: "For each chunk: parent_store.get(parent_id) → O(1) dict lookup. Swap chunk.text = parent.text (256→1024 tokens). Deduplicate by parent_id — multiple children → one parent.", exit: "→ chunks with full 1024-token parent context" },
                { n: 9, label: "Cross-Encoder Reranking", ms: "~180ms", color: COLORS.pink,
                  detail: "BGE-reranker-base. 20 (query, passage) pairs scored in one batched predict() call. Full self-attention: query tokens ↔ passage tokens. Sigmoid(logit) → confidence. Top-5 selected.", exit: "→ 5 RetrievedChunks, sigmoid-scored, method='reranked'" },
                { n: 10, label: "Session Memory Load", ms: "~20ms", color: COLORS.blue,
                  detail: "PostgreSQL: SELECT last 12 rows (6 turns) for session_id ORDER BY DESC LIMIT 12, then ASC. format_for_prompt() → 'User: ...\\nAssistant: ...' string. Failure → returns ''.", exit: "→ conversation history string (or '' on first turn)" },
                { n: 11, label: "Groq LLM Generation", ms: "~1200ms", color: COLORS.green,
                  detail: "System prompt 6 rules. Context: 5 parent chunks with [Source N: file, p.page] labels. History block. Query. Temperature 0.0. Max 1024 tokens. Retry x3 on timeout/429. Disclaimer appended.", exit: "→ cited grounded answer + confidence score" },
                { n: 12, label: "Cache + Memory Write", ms: "~65ms", color: COLORS.gray,
                  detail: "cache.set(): BGE embed + diskcache write. memory.add_turn(): INSERT 2 rows (user + assistant) into chat_sessions. Both wrapped in try/except — failures non-fatal.", exit: "→ ChatResponse {answer, sources[5], confidence, latency_ms}" },
              ].map((step) => (
                <div key={step.n} style={{ background: COLORS.card, border: `1px solid ${step.color}44`, borderRadius: 10, padding: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 26, height: 26, borderRadius: "50%", background: step.color + "22", border: `2px solid ${step.color}`, display: "flex", alignItems: "center", justifyContent: "center", color: step.color, fontWeight: 900, fontSize: 12 }}>{step.n}</div>
                      <span style={{ color: step.color, fontWeight: 700, fontSize: 13 }}>{step.label}</span>
                    </div>
                    <Badge text={step.ms} color={step.color} small />
                  </div>
                  <div style={{ color: COLORS.muted, fontSize: 11.5, marginBottom: 8, lineHeight: 1.6 }}>{step.detail}</div>
                  <div style={{ background: "#0f172a", borderRadius: 6, padding: "5px 10px", color: COLORS.muted, fontSize: 11 }}>
                    <span style={{ color: step.color }}>↳ </span>{step.exit}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            TAB 4 — EVALUATION & MLOPS
        ══════════════════════════════════════════════════════════════ */}
        {activeTab === "eval" && (
          <div>
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <h2 style={{ color: COLORS.text, fontSize: 22, fontWeight: 800, marginBottom: 6 }}>📊 Evaluation & MLOps</h2>
              <p style={{ color: COLORS.muted }}>LLM-as-judge evaluation · 50 golden questions · CI/CD · Prometheus metrics</p>
            </div>

            {/* Metrics big */}
            <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
              <MetricBig value="0.87" label="Faithfulness" sub="Claims grounded in context" color={COLORS.green} />
              <MetricBig value="0.84" label="Answer Relevance" sub="Addresses the question" color={COLORS.blue} />
              <MetricBig value="0.81" label="Context Recall" sub="Ground truth in context" color={COLORS.cyan} />
              <MetricBig value="0.79" label="Context Precision" sub="Useful fraction of context" color={COLORS.purple} />
              <MetricBig value="0.83" label="Recall@5" sub="Hybrid retrieval" color={COLORS.teal} />
              <MetricBig value="0.71" label="Recall@5" sub="Dense-only baseline" color={COLORS.orange} />
              <MetricBig value="+17%" label="Improvement" sub="Hybrid vs dense-only" color={COLORS.pink} />
              <MetricBig value="82/82" label="Tests Pass" sub="All 4 phases" color={COLORS.indigo} />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <div>
                <InfoCard title="Evaluation Framework (ragas_eval.py)" color={COLORS.green} icon="🔬"
                  badges={[{ text: "LLM-as-judge", color: COLORS.green }, { text: "custom impl", color: COLORS.teal }]}
                  items={[
                    "50-question golden test set across 10 medical categories (5 per category)",
                    "Categories: cardiovascular, pharmacology, neurology, endocrinology, nephrology, pulmonology, gastroenterology, hematology, psychiatry, emergency",
                    "Each question: question, ground_truth, category — manually verified",
                    "4 metrics: Faithfulness · Answer Relevance · Context Recall · Context Precision",
                    "LLM judge: same Groq model with rubric prompt → Score: X.XX extraction",
                    "_extract_score() handles: 'Score: 0.85', '0.85/1', bare '0.85' — negative guard included",
                    "1-second sleep between samples (Groq rate limiting)",
                    "Results saved: evaluation/results.json with per-sample breakdown",
                    "Run: python -m src.evaluation.ragas_eval --max-samples 20",
                  ]}
                />

                <InfoCard title="Why custom metrics, not RAGAS library?" color={COLORS.teal} icon="💡"
                  items={[
                    "RAGAS had a hard dependency conflict: imports langchain_community.chat_models.vertexai which was absent in our locked LangChain version",
                    "More importantly: custom implementation means every calculation is explainable in an interview — 'I know what each metric measures and why'",
                    "Faithfulness: LLM judge asks if answer claims are entailed by retrieved context (NLI framing)",
                    "Answer Relevance: LLM judge asks if answer addresses the question (topic match)",
                    "Context Recall: LLM judge checks if ground truth information is present in retrieved context",
                    "Context Precision: LLM judge rates what fraction of retrieved context is actually useful",
                  ]}
                />

                <InfoCard title="GitHub Actions CI Pipeline (5 stages)" color={COLORS.indigo} icon="🔄"
                  items={[
                    "Stage 1 Quality (~30s): ruff check (lint) + ruff format --check + mypy src/",
                    "Stage 2 Security (~60s): TruffleHog secret scan (git diff) + pip-audit CVE scan",
                    "Stage 3 Tests (~90s): pytest 82 tests + coverage report + Codecov upload",
                    "Stage 4 Docker (~3min): build with GitHub Actions layer cache + Trivy image scan",
                    "Stage 5 Deploy (on release only): SSH → git pull → docker compose up -d --build",
                    "Coverage threshold: --cov-fail-under=70 enforced in pytest",
                    "pre-commit hooks: ruff + ruff-format + detect-secrets — runs locally on git commit",
                  ]}
                />
              </div>

              <div>
                <InfoCard title="Prometheus Metrics + Grafana" color={COLORS.cyan} icon="📡"
                  items={[
                    "medirag_requests_total {method, endpoint, status_code} — compute error rate per endpoint",
                    "medirag_request_latency_seconds histogram — 7 buckets: 0.1, 0.25, 0.5, 1.0, 2.0, 5.0, 10.0s — P50/P95/P99",
                    "medirag_cache_hits_total — track hit rate over time, alert on sudden drop",
                    "medirag_emergency_queries_total — alert on spike (vulnerable user cluster or probing)",
                    "Grafana: docker-compose.monitoring.yml + auto-provisioned datasource + dashboard JSON",
                    "Dashboard panels: request rate · P50/P95/P99 latency · cache hits · error rate · emergency count",
                    "Scrape interval: 15s from prometheus.yml targeting api:8000/metrics and qdrant:6333/metrics",
                  ]}
                />

                <InfoCard title="LangSmith Tracing (optional, free tier)" color={COLORS.purple} icon="🔭"
                  items={[
                    "Enabled via LANGCHAIN_TRACING_V2=true + LANGCHAIN_API_KEY env vars",
                    "Every Groq LLM call traced: input prompt, output, token counts, latency",
                    "Project: medirag-pro (configurable via LANGCHAIN_PROJECT)",
                    "Free tier: sufficient for development and portfolio demos",
                    "Provides: per-call prompt inspection, token cost tracking, latency profiling",
                  ]}
                />

                <InfoCard title="Health Endpoint — 4 Component Checks" color={COLORS.green} icon="❤️"
                  items={[
                    "GET /health → always returns HTTP 200 (load balancers use status field, not HTTP code)",
                    "_check_qdrant(): dual-mode connection (cloud URL or local host:port) · reports collections count + mode",
                    "_check_postgres(): pool_pre_ping=True (works with Neon connection pooler) · reports mode (managed/local)",
                    "_check_embedder(): non-loading check — 'degraded' if model not yet loaded (normal on cold start)",
                    "_check_cache(): SemanticCache() init + len() report",
                    "Overall: HEALTHY if qdrant + postgres both healthy. DEGRADED otherwise.",
                    "Response includes: version, environment, latency_ms for the health check itself",
                  ]}
                />

                <InfoCard title="Versioning & Release Strategy" color={COLORS.orange} icon="🏷️"
                  items={[
                    "Semantic versioning: MAJOR.MINOR.PATCH",
                    "PATCH (0.1.1): bug fixes, docs. MINOR (0.2.0): new features. MAJOR (1.0.0): breaking changes",
                    "GitHub Flow: feature branches from main → PR → CI must pass → merge",
                    "Tags: git tag -a v0.1.0 -m 'message' → git push origin v0.1.0",
                    "CHANGELOG.md in Keep-a-Changelog format",
                    "SECURITY.md: vulnerability reporting process + known considerations",
                    "CONTRIBUTING.md: PR checklist, commit format, dev setup",
                  ]}
                />
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════
            TAB 5 — DEPLOYMENT
        ══════════════════════════════════════════════════════════════ */}
        {activeTab === "deploy" && (
          <div>
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <h2 style={{ color: COLORS.text, fontSize: 22, fontWeight: 800, marginBottom: 8 }}>🚀 Three Deployment Targets — One Codebase</h2>
              <p style={{ color: COLORS.muted, fontSize: 13, maxWidth: 700, margin: "0 auto 16px" }}>
                Zero application code changes between targets. Only environment variables differ.
                The config abstraction in <code style={{ color: COLORS.cyan }}>src/config.py</code> switches
                Qdrant between self-hosted (host+port) and cloud (URL+API key) mode,
                and PostgreSQL between local and managed (Neon DATABASE_URL), based on which env vars are present.
              </p>
              <div style={{ display: "flex", justifyContent: "center", gap: 10 }}>
                <Badge text="Free → VPS migration: under 10 minutes" color={COLORS.green} />
                <Badge text="Zero code diff between targets" color={COLORS.blue} />
                <Badge text="$0/month on free tier" color={COLORS.green} />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 24 }}>

              {/* Local */}
              <div style={{ background: COLORS.card, border: `1px solid ${COLORS.blue}55`, borderRadius: 14, overflow: "hidden" }}>
                <div style={{ background: COLORS.blue + "22", padding: "14px 16px", borderBottom: `1px solid ${COLORS.blue}33` }}>
                  <div style={{ color: COLORS.blue, fontWeight: 800, fontSize: 15 }}>💻 Local Development</div>
                  <div style={{ color: COLORS.muted, fontSize: 11, marginTop: 3 }}>docker compose up -d</div>
                </div>
                <div style={{ padding: 16 }}>
                  {["Qdrant (Docker :6333)", "PostgreSQL (Docker :5432)", "FastAPI (uvicorn :8000)", "Streamlit (:8501)", "Prometheus + Grafana (optional)"].map(s => (
                    <ServicePill key={s} name={s} role="" color={COLORS.blue} free />
                  ))}
                  <div style={{ marginTop: 12, background: "#0f172a", borderRadius: 8, padding: 10 }}>
                    <div style={{ color: COLORS.muted, fontSize: 11, marginBottom: 6 }}>Key env vars:</div>
                    <code style={{ display: "block", color: COLORS.blue, fontSize: 10.5 }}>QDRANT_HOST=localhost</code>
                    <code style={{ display: "block", color: COLORS.blue, fontSize: 10.5 }}>POSTGRES_HOST=localhost</code>
                    <code style={{ display: "block", color: COLORS.blue, fontSize: 10.5 }}>API_BACKEND_URL=http://localhost:8000</code>
                  </div>
                  <div style={{ marginTop: 10, color: COLORS.muted, fontSize: 11 }}>
                    <div style={{ color: COLORS.green, fontWeight: 700, marginBottom: 4 }}>✅ Strengths</div>
                    Full persistence · Fast iteration · All features · One-command startup
                  </div>
                </div>
              </div>

              {/* Free Cloud */}
              <div style={{ background: COLORS.card, border: `2px solid ${COLORS.green}66`, borderRadius: 14, overflow: "hidden", position: "relative" }}>
                <div style={{ position: "absolute", top: 10, right: 10 }}>
                  <Badge text="$0/month" color={COLORS.green} />
                </div>
                <div style={{ background: COLORS.green + "22", padding: "14px 16px", borderBottom: `1px solid ${COLORS.green}33` }}>
                  <div style={{ color: COLORS.green, fontWeight: 800, fontSize: 15 }}>☁️ Free Cloud</div>
                  <div style={{ color: COLORS.muted, fontSize: 11, marginTop: 3 }}>git push hf hf-deploy:main</div>
                </div>
                <div style={{ padding: 16 }}>
                  {[
                    ["HuggingFace Space", "FastAPI + Streamlit · 16GB RAM"],
                    ["Qdrant Cloud", "Managed vector DB · 1GB free"],
                    ["Neon PostgreSQL", "Managed PG · 512MB · SSL required"],
                    ["Groq API", "LLM inference · free tier"],
                    ["LangSmith", "LLM tracing · free tier"],
                  ].map(([name, role]) => (
                    <ServicePill key={name} name={name} role={role} color={COLORS.green} free />
                  ))}
                  <div style={{ marginTop: 12, background: "#0f172a", borderRadius: 8, padding: 10 }}>
                    <div style={{ color: COLORS.muted, fontSize: 11, marginBottom: 6 }}>Key env vars (HF Secrets):</div>
                    <code style={{ display: "block", color: COLORS.green, fontSize: 10.5 }}>QDRANT_URL=https://xxx.qdrant.io</code>
                    <code style={{ display: "block", color: COLORS.green, fontSize: 10.5 }}>DATABASE_URL=postgresql://...neon.tech?sslmode=require</code>
                    <code style={{ display: "block", color: COLORS.green, fontSize: 10.5 }}>API_BACKEND_URL=http://localhost:8000</code>
                  </div>
                  <div style={{ marginTop: 10, color: COLORS.muted, fontSize: 11 }}>
                    <div style={{ color: COLORS.warning, fontWeight: 700, marginBottom: 4 }}>⚠️ Known Limits</div>
                    BM25 + parent chunks reset on Space restart (re-ingest needed) · Qdrant vectors persist ·
                    HF Spaces is its own git repo — push directly, no GitHub linking
                  </div>
                </div>
              </div>

              {/* VPS */}
              <div style={{ background: COLORS.card, border: `1px solid ${COLORS.purple}55`, borderRadius: 14, overflow: "hidden" }}>
                <div style={{ background: COLORS.purple + "22", padding: "14px 16px", borderBottom: `1px solid ${COLORS.purple}33` }}>
                  <div style={{ color: COLORS.purple, fontWeight: 800, fontSize: 15 }}>🖥️ VPS (Paid)</div>
                  <div style={{ color: COLORS.muted, fontSize: 11, marginTop: 3 }}>docker compose -f docker-compose.yml -f docker-compose.vps.yml up -d</div>
                </div>
                <div style={{ padding: 16 }}>
                  {["Nginx (:80/:443, WebSocket)", "FastAPI (:8000)", "Streamlit (:8501)", "Qdrant (Docker)", "PostgreSQL (Docker)"].map(s => (
                    <ServicePill key={s} name={s} role="" color={COLORS.purple} />
                  ))}
                  <div style={{ marginTop: 12, background: "#0f172a", borderRadius: 8, padding: 10 }}>
                    <div style={{ color: COLORS.muted, fontSize: 11, marginBottom: 6 }}>Key env vars:</div>
                    <code style={{ display: "block", color: COLORS.purple, fontSize: 10.5 }}>QDRANT_HOST=qdrant</code>
                    <code style={{ display: "block", color: COLORS.purple, fontSize: 10.5 }}>POSTGRES_HOST=postgres</code>
                    <code style={{ display: "block", color: COLORS.purple, fontSize: 10.5 }}>API_BACKEND_URL=http://YOUR_IP:8000</code>
                    <code style={{ display: "block", color: COLORS.purple, fontSize: 10.5 }}>CORS_ORIGINS=https://yourdomain.com</code>
                  </div>
                  <div style={{ marginTop: 10, color: COLORS.muted, fontSize: 11 }}>
                    <div style={{ color: COLORS.green, fontWeight: 700, marginBottom: 4 }}>✅ Strengths</div>
                    Full persistence · Always-on · HTTPS via Certbot · Interview-reliable
                  </div>
                </div>
              </div>
            </div>

            {/* Architecture abstraction */}
            <div style={{ background: COLORS.card, border: `1px solid ${COLORS.cyan}44`, borderRadius: 12, padding: 20, marginBottom: 16 }}>
              <div style={{ color: COLORS.cyan, fontWeight: 800, fontSize: 14, marginBottom: 12 }}>🔌 The Config Abstraction — How One Codebase Serves Three Targets</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                <div>
                  <div style={{ color: COLORS.muted, fontSize: 12, marginBottom: 8 }}>Qdrant mode switching in <code style={{ color: COLORS.cyan }}>qdrant_store.py</code>:</div>
                  <pre style={{ background: "#0f172a", borderRadius: 8, padding: 12, fontSize: 10.5, color: COLORS.muted, overflowX: "auto" }}>{`def _build_qdrant_client():
    if settings.uses_qdrant_cloud:
        # Free cloud: URL + API key
        return QdrantClient(
            url=settings.qdrant_url,
            api_key=settings.qdrant_api_key,
        )
    else:
        # Local / VPS: host + port
        return QdrantClient(
            host=settings.qdrant_host,
            port=settings.qdrant_port,
        )`}</pre>
                </div>
                <div>
                  <div style={{ color: COLORS.muted, fontSize: 12, marginBottom: 8 }}>Database URL resolution in <code style={{ color: COLORS.cyan }}>config.py</code>:</div>
                  <pre style={{ background: "#0f172a", borderRadius: 8, padding: 12, fontSize: 10.5, color: COLORS.muted, overflowX: "auto" }}>{`@computed_field
@property
def database_url(self) -> str:
    if self.database_url_override:
        # Free cloud: Neon gives full URL
        # Must include ?sslmode=require
        return self.database_url_override
    # Local / VPS: assemble from parts
    return (f"postgresql://{user}:{pw}"
            f"@{host}:{port}/{db}")`}</pre>
                </div>
              </div>
            </div>

            {/* Migration command */}
            <div style={{ background: "linear-gradient(135deg, #065f46, #1e3a5f)", border: `1px solid ${COLORS.green}44`, borderRadius: 12, padding: 20 }}>
              <div style={{ color: COLORS.green, fontWeight: 800, fontSize: 14, marginBottom: 8 }}>⚡ Free → VPS Migration (under 10 minutes, zero code diff)</div>
              <pre style={{ background: "rgba(0,0,0,0.4)", borderRadius: 8, padding: 14, fontSize: 12, color: "#86efac", margin: 0 }}>{`cp .env.vps .env
# Edit only two values:
# POSTGRES_PASSWORD=strong_password_here
# API_BACKEND_URL=http://YOUR_VPS_IP:8000

docker compose -f docker-compose.yml -f docker-compose.vps.yml up -d

# Verify
curl http://YOUR_VPS_IP:8000/health`}</pre>
              <div style={{ marginTop: 12, color: "#86efac", fontSize: 12 }}>
                Every line of application code — retrieval, reranking, guardrails, evaluation, generation — is identical across all three targets. This is the entire point of the config abstraction.
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Footer */}
      <div style={{ textAlign: "center", borderTop: `1px solid ${COLORS.border}`, paddingTop: 24, color: COLORS.muted, fontSize: 12 }}>
        <div style={{ marginBottom: 8 }}>
          <strong style={{ color: COLORS.text }}>MediRAG Pro</strong> — Enterprise Medical RAG · Production-grade · $0 Free Tier
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap" }}>
          <Badge text="FastAPI" color={COLORS.green} small />
          <Badge text="Qdrant" color={COLORS.teal} small />
          <Badge text="BGE-small" color={COLORS.blue} small />
          <Badge text="BGE-reranker" color={COLORS.pink} small />
          <Badge text="BM25 + RRF" color={COLORS.orange} small />
          <Badge text="Groq FREE" color={COLORS.green} small />
          <Badge text="Neon FREE" color={COLORS.green} small />
          <Badge text="HF Spaces FREE" color={COLORS.green} small />
          <Badge text="Qdrant Cloud FREE" color={COLORS.green} small />
          <Badge text="LangSmith FREE" color={COLORS.green} small />
          <Badge text="Docker Compose" color={COLORS.blue} small />
          <Badge text="GitHub Actions" color={COLORS.indigo} small />
          <Badge text="82 Tests" color={COLORS.cyan} small />
          <Badge text="MIT License" color={COLORS.gray} small />
        </div>
      </div>
    </div>
  );
}
