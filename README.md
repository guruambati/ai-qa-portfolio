# AI QA Portfolio — Guru Ambati

![Type](https://img.shields.io/badge/type-AI%20QA%20Portfolio-purple)
![Repos](https://img.shields.io/badge/repos-11-blue)
![Tests](https://img.shields.io/badge/tests-642%2B-brightgreen)
![CI](https://img.shields.io/badge/CI-GitHub%20Actions-success)
![Python](https://img.shields.io/badge/python-3.11-blue)
![Node](https://img.shields.io/badge/node-20-green)

A curated collection of **hands-on AI QA portfolio projects** built to develop
and demonstrate practical skills in AI quality engineering, LLM evaluation,
RAG testing, agent testing, and GenAI QA automation.

> **Targeting roles:** AI QA Engineer · GenAI QA Engineer · LLM Evaluation Engineer
> · AI SDET · QA Automation Engineer

---

## Portfolio Overview

```mermaid
graph TD
    A[🧠 AI QA Portfolio\nguruambati] --> B[LLM Testing]
    A --> C[RAG Testing]
    A --> D[Agent Testing]
    A --> E[Data Quality]
    A --> F[API Testing]
    A --> G[Browser Testing]

    B --> B1[llm-response-validator\n64 tests]
    B --> B2[llm-regression-test-suite\n56 tests]
    B --> B3[prompt-engineering-test-lab\n64 tests]

    C --> C1[rag-testing-framework\n62 tests]

    D --> D1[agent-tool-call-testing-framework\n75 tests]

    E --> E1[ml-data-quality-validation-suite\n70 tests]
    E --> E2[synthetic-test-data-generator\n62 tests]
    E --> E3[ai-model-testing-framework\n62 tests]

    F --> F1[ai-api-contract-testing-framework\n62 tests]

    G --> G1[playwright-ai-test-suite\n65 tests]
```

---

## Projects

| # | Repository | What It Tests | Tests | Key Technologies |
|---|-----------|--------------|-------|-----------------|
| 1 | [llm-response-validator](https://github.com/guruambati/llm-response-validator) | LLM output contracts: schema, PII, safety, latency | 64 | Python, pytest, regex |
| 2 | [rag-testing-framework](https://github.com/guruambati/rag-testing-framework) | RAG retrieval: precision, recall, faithfulness, hallucination | 62 | Python, pytest, cosine similarity |
| 3 | [agent-tool-call-testing-framework](https://github.com/guruambati/agent-tool-call-testing-framework) | AI agent tool dispatch, retry, idempotency, memory | 75 | Python, pytest, dataclasses |
| 4 | [llm-regression-test-suite](https://github.com/guruambati/llm-regression-test-suite) | LLM quality drift detection across model versions | 56 | Python, pytest, similarity scoring |
| 5 | [playwright-ai-test-suite](https://github.com/guruambati/playwright-ai-test-suite) | AI chat UI, LLM API contracts, MCP tool validation | 65 | TypeScript, Playwright, Node 20 |
| 6 | [ai-model-testing-framework](https://github.com/guruambati/ai-model-testing-framework) | ML model accuracy, drift (PSI), latency, consistency | 62 | Python, pytest, statistics |
| 7 | [ml-data-quality-validation-suite](https://github.com/guruambati/ml-data-quality-validation-suite) | ML training data: nulls, duplicates, drift, leakage | 70 | Python, pytest, Pearson correlation |
| 8 | [ai-api-contract-testing-framework](https://github.com/guruambati/ai-api-contract-testing-framework) | LLM API contracts, retry, rate-limit, schema regression | 62 | Python, pytest, mock server |
| 9 | [synthetic-test-data-generator](https://github.com/guruambati/synthetic-test-data-generator) | Seed-based test data: customers, ML features, edge cases | 62 | Python, pytest, stdlib only |
| 10 | [prompt-engineering-test-lab](https://github.com/guruambati/prompt-engineering-test-lab) | Prompt quality, injection resistance, consistency scoring | 64 | Python, pytest, Jaccard similarity |
| 11 | [ai-qa-portfolio](https://github.com/guruambati/ai-qa-portfolio) | Master portfolio: roadmap, skills, interview prep | — | Markdown, Mermaid |

**Total: 642+ tests across 10 active repositories, all with GitHub Actions CI.**

---

## Skills Matrix

### AI QA Core Skills

| Skill | Evidence | Level |
|-------|---------|-------|
| LLM Response Validation | `llm-response-validator` — 13 check types, PII detection, safety gates | ⭐⭐⭐⭐ |
| RAG Evaluation | `rag-testing-framework` — 6 metrics: precision, recall, faithfulness, hallucination | ⭐⭐⭐⭐ |
| Agent Testing | `agent-tool-call-testing-framework` — retry, idempotency, side-effect isolation | ⭐⭐⭐⭐ |
| LLM Regression Testing | `llm-regression-test-suite` — golden dataset, drift detection, version comparison | ⭐⭐⭐⭐ |
| Prompt Engineering QA | `prompt-engineering-test-lab` — injection detection, consistency scoring, format validation | ⭐⭐⭐⭐ |
| Data Quality Validation | `ml-data-quality-validation-suite` — 6 check types, target leakage, PSI drift | ⭐⭐⭐⭐ |
| API Contract Testing | `ai-api-contract-testing-framework` — schema validation, retry, rate-limit, mock server | ⭐⭐⭐⭐ |

### Traditional QA / Automation Skills

| Skill | Evidence | Level |
|-------|---------|-------|
| Playwright | `playwright-ai-test-suite` — TypeScript, MCP, route interception, CI | ⭐⭐⭐⭐⭐ |
| Python + pytest | All 10 Python repos — fixtures, parametrize, conftest, coverage | ⭐⭐⭐⭐⭐ |
| API Automation | `ai-api-contract-testing-framework` + Fortinet experience | ⭐⭐⭐⭐⭐ |
| CI/CD | GitHub Actions in every repo — Python 3.11, Node 20, coverage upload | ⭐⭐⭐⭐ |
| SQL | Professional experience — data validation, query testing | ⭐⭐⭐⭐ |
| Docker / Kubernetes | Fortinet professional experience | ⭐⭐⭐⭐ |
| AWS / S3 | `s3-storage-automation` — boto3, CRUD, multipart, policies | ⭐⭐⭐⭐ |
| Java | Professional — Selenium, RestAssured, TestNG | ⭐⭐⭐⭐ |

---

## AI QA Roadmap

```mermaid
gantt
    title AI QA Learning & Build Roadmap
    dateFormat  YYYY-MM
    section Foundations
    Python + pytest mastery          :done, 2024-01, 2024-03
    Playwright fundamentals          :done, 2024-02, 2024-04
    Prompt Engineering basics        :done, 2024-03, 2024-05
    section Core AI QA
    LLM Response Validation          :done, 2024-04, 2024-06
    RAG Testing Framework            :done, 2024-05, 2024-07
    Agent Tool Testing               :done, 2024-06, 2024-08
    LLM Regression Suite             :done, 2024-07, 2024-09
    section Advanced
    Playwright AI Test Suite         :done, 2024-08, 2024-10
    Data Quality Validation          :done, 2024-09, 2024-11
    API Contract Testing             :done, 2024-10, 2024-12
    Prompt Engineering Lab           :done, 2024-11, 2025-01
    section Next
    DeepEval Integration             :active, 2025-01, 2025-03
    RAGAS Integration                :2025-02, 2025-04
    LangGraph Agent Testing          :2025-03, 2025-05
    LLM Observability / Tracing      :2025-04, 2025-06
```

---

## Background

**Professional Experience:**
- SDET at Fortinet — Selenium, Playwright, RestAssured, API automation, Java, Python
- Experience with Jenkins, Docker, Kubernetes, Linux CLI, AWS/S3
- ICBC and SVB automation experience

**Currently Building:**
- DeepEval integration for LLM evaluation
- RAGAS-style RAG evaluation
- LangGraph agent testing

**Targeting:**
AI QA Engineer · GenAI QA Engineer · LLM Evaluation Engineer · AI SDET

---

## Resume Bullets

See [`docs/resume-bullets-master.md`](docs/resume-bullets-master.md)

## Interview Prep

See [`docs/interview-prep.md`](docs/interview-prep.md)

## Full Roadmap

See [`docs/ai-qa-roadmap.md`](docs/ai-qa-roadmap.md)
