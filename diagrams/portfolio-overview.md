# Portfolio Architecture Diagrams

## Complete Portfolio Map

```mermaid
graph TD
    A[🧠 guruambati\nAI QA Portfolio] --> LLM
    A --> RAG
    A --> AGENT
    A --> DATA
    A --> API
    A --> BROWSER

    subgraph LLM [LLM Testing Layer]
        L1[llm-response-validator\ncontracts · PII · safety · latency]
        L2[llm-regression-test-suite\ngolden dataset · drift · versions]
        L3[prompt-engineering-test-lab\nformat · consistency · injection]
    end

    subgraph RAG [RAG Testing Layer]
        R1[rag-testing-framework\nprecision · recall · faithfulness\nhallucination · citation]
    end

    subgraph AGENT [Agent Testing Layer]
        AG1[agent-tool-call-testing-framework\ntools · retry · idempotency · memory]
    end

    subgraph DATA [Data & Model Layer]
        D1[ml-data-quality-validation-suite\nnulls · duplicates · drift · leakage]
        D2[ai-model-testing-framework\naccuracy · PSI · P99 · consistency]
        D3[synthetic-test-data-generator\ncustomers · ML features · edge cases]
    end

    subgraph API [API Layer]
        AP1[ai-api-contract-testing-framework\nschema · retry · rate-limit · mock]
    end

    subgraph BROWSER [Browser + E2E Layer]
        B1[playwright-ai-test-suite\nUI · API · MCP · TypeScript]
    end
```

---

## RAG Pipeline Architecture

```mermaid
flowchart LR
    A[Documents] --> B[DocumentIngester]
    B --> C[TextChunker\nfixed/sentence/paragraph]
    C --> D[EmbeddingEngine\nhash-based, no API key]
    D --> E[(InMemoryVectorStore)]
    F[Query] --> G[embed query]
    G --> E
    E --> H[Top-K Chunks]
    H --> I[Mock / Real LLM]
    I --> J[RAGMetrics]
    J --> K{6 Metrics}
    K --> K1[Context Precision]
    K --> K2[Context Recall]
    K --> K3[Faithfulness]
    K --> K4[Hallucination Score]
    K --> K5[Answer Relevance]
    K --> K6[Citation Validation]
```

---

## Agent Testing Architecture

```mermaid
flowchart TD
    A[AgentRunner] --> B{Tool Registry}
    B --> C[CalculatorTool]
    B --> D[WeatherTool]
    B --> E[EmailSenderTool]
    B --> F[DatabaseLookupTool]
    A --> G[Retry Logic\nretryable vs non-retryable]
    A --> H[Session Memory\ncontext key-value store]
    A --> I[Call Audit Log]
    G --> J[PlanExecutor\nmulti-step plans]
    J --> K[Step Results]
    K --> L{abort_on_failure?}
    L -- yes --> M[Stop]
    L -- no  --> N[Continue]
```

---

## Prompt Testing Architecture

```mermaid
flowchart LR
    A[PromptTemplate] --> B[RenderedPrompt]
    C[Variables] --> B
    B --> D[PromptRunner]
    E[MockLlm\nseed-based] --> D
    D --> F[PromptResult]
    F --> G[FormatValidator\njson/list/length/keyword]
    F --> H[ConsistencyScorer\nJaccard across N runs]
    F --> I[InjectionDetector\nresisted vs pwned]
    F --> J[QualityScorer\ncomposite score]
    G & H & I & J --> K[EvalResult / QualityScore]
```
