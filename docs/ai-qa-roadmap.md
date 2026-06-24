# AI QA Learning & Build Roadmap

## What I've Built (Completed)

### Phase 1 — LLM Quality Fundamentals
| Project | What I Learned |
|---------|---------------|
| `llm-response-validator` | How to write quality contracts for LLM outputs. Why exact string match fails for AI. How to test schema, PII, safety, and latency independently. |
| `llm-regression-test-suite` | How golden datasets work. Why blended similarity (Jaccard + F1) handles paraphrase variation. How to build a drift detector that surfaces regressions between model versions. |

### Phase 2 — RAG & Retrieval Testing
| Project | What I Learned |
|---------|---------------|
| `rag-testing-framework` | How RAG pipelines work end-to-end. Why chunking strategy affects retrieval quality. What context precision vs recall means and why both matter. How to detect hallucination at sentence level. |

### Phase 3 — Agent & Tool Testing
| Project | What I Learned |
|---------|---------------|
| `agent-tool-call-testing-framework` | How AI agents dispatch to tools. Why idempotency testing is different from functional testing. How to test retry behaviour without real network calls. Why non-retryable errors should never trigger retry. |

### Phase 4 — Prompt Engineering QA
| Project | What I Learned |
|---------|---------------|
| `prompt-engineering-test-lab` | How to version prompts as typed objects. Five categories of prompt injection. How Jaccard similarity measures output consistency without requiring identical strings. |

### Phase 5 — Data & Infrastructure
| Project | What I Learned |
|---------|---------------|
| `ml-data-quality-validation-suite` | How target leakage silently destroys ML models. Why PSI is preferred over Z-score for drift. How train/test overlap causes optimistic metrics. |
| `ai-model-testing-framework` | How to gate model deployment on quality checks. Why P99 latency matters more than mean. How PSI measures distribution shift. |
| `ai-api-contract-testing-framework` | How contract testing differs from integration testing. Why 429 must include Retry-After. How to test retry logic without real network calls. |
| `synthetic-test-data-generator` | Why seed-based generation is non-negotiable for test reproducibility. How to generate realistic feature distributions without external libraries. |
| `playwright-ai-test-suite` | How to test LLM APIs from the browser context. How route interception catches frontend bugs that API tests miss. MCP tool-call audit patterns. |

---

## What I'm Building Next

### Priority 1 — DeepEval Integration (Next 4–6 weeks)

**Repo:** `deepeval-llm-evaluation-lab`

**Why:** DeepEval is the most-mentioned framework in AI QA job descriptions. Having
a repo that uses it directly answers "have you used DeepEval?" in every interview.

**Plan:**
- Install DeepEval, point at local Ollama (free, no API key)
- Implement AnswerRelevancyMetric, FaithfulnessMetric, HallucinationMetric
- Add GEval for custom criteria
- Run against golden Q&A pairs from `llm-regression-test-suite`
- Add GitHub Actions CI with DeepEval test runner

---

### Priority 2 — RAGAS Integration (Weeks 5–8)

**Repo:** `ragas-rag-evaluation-lab`

**Why:** RAGAS is the standard RAG evaluation library. My `rag-testing-framework`
implements the same metrics from scratch. Adding actual RAGAS shows I can use
the real tooling AND understand the underlying math.

**Plan:**
- Add `ragas_integration.py` to existing `rag-testing-framework`
- Run same golden Q&A pairs through RAGAS and compare scores
- Show side-by-side: custom vs RAGAS implementation
- Document where they agree and where they differ

---

### Priority 3 — LangGraph Agent Testing (Weeks 8–12)

**Repo:** `langgraph-agent-testing-lab`

**Why:** LangGraph is the dominant agent framework. My `agent-tool-call-testing-framework`
tests a mock agent. Testing a real LangGraph agent shows production-level skills.

**Plan:**
- Build a simple 3-node LangGraph agent (search → summarise → respond)
- Port the tool validation tests to run against real agent
- Add conditional routing tests (agent takes different paths based on input)
- Add state validation at each node

---

### Priority 4 — LLM Observability (Weeks 12–16)

**Repo:** `llm-observability-tracing`

**Why:** LangSmith and Langfuse are how production teams debug LLM apps. This
shows I can trace a bad response back to its root cause.

**Plan:**
- Integrate Langfuse (open source, self-hostable)
- Add trace logging to `rag-testing-framework`
- Show how to find which retrieved chunk caused a hallucination
- Add latency breakdown: retrieval time vs generation time

---

## The Complete Picture

```mermaid
graph LR
    A[Traditional QA\nSelenium·Playwright\nRestAssured·Java] --> B[AI QA Core\n10 repos built]
    B --> C[Framework Integration\nDeepEval·RAGAS\nLangGraph·Langfuse]
    C --> D[Production AI QA\nObservability·Tracing\nSecurity·Evals]
    D --> E[Target Roles\nAI QA Engineer\nGenAI QA\nLLM Eval Engineer]
```
