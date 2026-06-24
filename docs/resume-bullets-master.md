# Master Resume Bullets — AI QA Portfolio

All resume bullets for all 10 repositories in one place.
Pick 3–5 that best match the role you're applying for.
Never use more than 5 project bullets on a single resume.

---

## For AI QA Engineer / GenAI QA Engineer roles

**Lead with these — highest signal for the role:**

- Built a pytest-based LLM response validation framework with 13 check types covering
  structural, semantic, safety, and performance contracts; catches PII leakage, JSON
  schema violations, harmful content, and latency SLA breaches in LLM outputs

- Developed a RAG evaluation framework implementing six quality metrics — context
  precision, context recall, faithfulness, hallucination score, answer relevance,
  and citation validation — with 62 tests and GitHub Actions CI, no paid API key
  required

- Designed a prompt engineering test lab validating zero-shot, one-shot, and few-shot
  templates for format compliance, multi-run consistency (Jaccard scoring), and
  injection resistance against a 16-case attack catalogue including direct injection,
  role-play jailbreaks, and indirect injection

- Built a golden-dataset LLM regression testing framework with blended similarity
  scoring (Jaccard + token F1), safety regression checks, JSON schema validation,
  and a DriftDetector that surfaces quality regressions between model versions

---

## For AI SDET / QA Automation Engineer roles

**Lead with these — strongest automation signal:**

- Built a Playwright + TypeScript end-to-end test suite for AI applications with
  65 tests across LLM API contract validation, browser-context fetch interception,
  MCP tool-call audit logging, and accessibility safety checks; CI uploads HTML
  reports and trace files as GitHub Actions artifacts

- Implemented a contract testing framework for LLM service APIs (Python, pytest)
  validating request schema, response structure, PII safety, latency P99 SLA,
  rate-limit headers, and retry behaviour; all 62 tests run against an in-process
  mock server with no real API key

- Designed and implemented an AI agent tool testing framework with 75 tests covering
  tool parameter validation, exponential back-off retry logic, idempotency contracts,
  side-effect isolation, and multi-step plan execution across four mock tools

---

## For LLM Evaluation Engineer roles

**Lead with these — strongest evaluation signal:**

- Built a RAG evaluation framework from scratch implementing PSI-based retrieval
  drift detection, token-level faithfulness scoring, and citation validation; metrics
  align with RAGAS methodology and run offline without external API dependencies

- Developed a synthetic test data generator (Python, stdlib only) producing seed-based
  customer profiles, ML feature sets with configurable distribution shapes and class
  imbalance, and 47 deliberate edge cases across null, boundary, invalid-type, SQL
  injection, and extreme-numeric categories

- Implemented a data quality validation suite for ML pipelines with six check types
  — missing values, exact and near-duplicate detection, schema enforcement, PSI
  distribution drift, target leakage via Pearson correlation, and train/test split
  overlap — gating ML data pipelines in CI

---

## For MLOps / ML QA roles

**Lead with these:**

- Built a protocol-agnostic ML model quality framework (Python, pytest) with five
  check categories — accuracy threshold/regression, PSI-based data drift, P99 latency
  profiling, prediction consistency, and declarative edge case handling — treating
  model deployment as a software release with automated quality gates

- Designed a data quality validation framework for ML training data covering target
  leakage detection via Pearson correlation, train/test split overlap via MD5 row
  hashing, and PSI distribution drift; uses ERROR/WARNING severity to allow
  configurable CI gates

---

## Supporting bullets (add to any resume as secondary points)

- All 10 repositories include GitHub Actions CI workflows running on Python 3.11
  (or Node 20 for Playwright); every push triggers full pytest suite with coverage
  reporting and artifact upload

- Designed every framework with zero paid-API-key dependencies — all tests use
  deterministic mock backends so the full suite runs in CI in under 2 seconds

- Structured all projects with separated source modules, pytest fixtures in conftest,
  docs/interview-notes.md, and docs/resume-bullets.md so each repo is self-contained
  and explainable in an interview

---

## How to Use This Document

1. Read the job description carefully
2. Identify the primary role focus (AI QA / SDET / LLM Eval / MLOps)
3. Pick 2 bullets from the matching section above
4. Pick 1 supporting bullet
5. Add your professional experience bullets (Fortinet, ICBC, SVB) above these
6. Total project bullets: 3–4 maximum
