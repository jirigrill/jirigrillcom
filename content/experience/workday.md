---
role: Senior Software Engineer
company: Workday
companyUrl: "https://www.workday.com"
start: "2019-07"
end: "2026-10"
location: Prague, Czechia
stack: [Python, SQL, LLMs, LangGraph, LangSmith, RAG, Evals, ETL, dbt, BigQuery, GCP, Docker, CI/CD]
summary: Hands-on IC across Workday's People Analytics organization — starting as a Senior Data Scientist building enterprise data products and internal platforms before transitioning to Senior Software Engineer focused on production AI agents.
---

#### AI Agent Engineering (2024–2026)

- **Multi-Agent Decision Intelligence (HR domain)**: Built domain tools, agent prompts, and **human-in-the-loop (HITL)** clarification nodes (returning structured follow-up questions for ambiguous queries) for Workday's [Decision Intelligence Agent](https://www.workday.com/en-us/ai-agents/decision-intelligence.html) in **Python** and **LangGraph** using **Claude (AWS Bedrock)**, **Gemini**, and **OpenAI** models over structured enterprise HR data.
- **Prompt-Injection & Worker-Level PII Guardrails**: Implemented inline **LLM-as-a-classifier** prompt-injection screening and layered **worker-level PII guardrails** combining LLM screening with deterministic **tool-layer filtering and aggregation checks** to block disclosure of individual HR attributes.
- **Offline & Online Agent Evaluation**: Built automated **offline and online evaluation** pipelines (tool-call correctness, task completion, and **LLM-as-a-judge** scoring) backed by a curated golden dataset of HR scenarios and **LangSmith** trace observability.
- **Internal Support RAG Prototype**: Built an internal **RAG** Q&A prototype indexing admin guides, Google Docs, and Slack channels (**vector search / embeddings**, **ChromaDB**) for product implementers and support teams.

#### Enterprise Data Products & Platforms (2019–2024)

- **Augmented Analytics Data Models**: Designed HR analytical data models and chained **Python and SQL** **ETL** transformation pipelines for recruiting and worker-skills domains feeding Workday's [automated insight engine](https://www.workday.com/en-us/ai-platform/augmented-analytics-software.html) across **hundreds of enterprise customers**.
- **Product Adoption Analytics Backend (0 → 1)**: Sole-built the greenfield GCP analytics backend (**Cloud Scheduler**, **Cloud Run**, **Docker**, **CI/CD**, **dbt**, **BigQuery**) transforming warehouse usage data into MAU, MAT, and feature-adoption models with automated **dbt** completeness, sync, and business-metric tests for analyst-owned **Looker Studio** dashboards.
- **Customer Data Quality Diagnostics**: Built an internal **Python and SQL** web application running daily data-profiling checks (missing data, granularity mismatches, input inconsistencies) across customer source feeds, tracing downstream impact and posting automated alerts to Slack.
