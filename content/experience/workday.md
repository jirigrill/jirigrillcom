---
role: Senior Software Engineer
company: Workday
companyUrl: "https://www.workday.com"
start: "2019-07"
end: "2026-10"
location: Prague, Czechia
stack: [Python, SQL, LLMs, LangGraph, LangSmith, Evals, ETL, dbt, BigQuery, GCP, Docker, CI/CD]
summary: Hands-on IC in Workday's People Analytics organization, shipping HR data products, internal GCP analytics platforms, and production LLM agents for enterprise customers.
---

#### AI Agent Engineering (2024–2026)

- **Decision Intelligence Agent (HR domain)**: Built HR-domain tools, agent prompts, and human-in-the-loop clarification flows on a ~10-person team shipping Workday's [Decision Intelligence Agent](https://www.workday.com/en-us/ai-agents/decision-intelligence.html) in Python and LangGraph over structured enterprise HR data.
- **Prompt-Injection & PII Guardrails**: Implemented prompt-injection screening and layered worker-level PII protection, combining LLM classification with deterministic tool-layer filtering and aggregation checks to prevent individual employee data disclosure.
- **Agent Evaluations**: Built automated evaluation pipelines covering tool-call correctness, task completion, and LLM-as-a-judge scoring against a curated golden HR dataset, paired with LangSmith tracing.
- **Internal Support RAG**: Built an internal simple RAG Q&A using ChromaDB over admin guides, Google Docs, and Slack channels to test self-serve lookup for product implementers and support teams.

#### Enterprise Data Products & Platforms (2019–2024)

- **Augmented Analytics Data Models**: Designed HR analytical data models and chained Python and SQL ETL transformation pipelines for recruiting and worker-skills domains feeding Workday's [automated insight engine](https://www.workday.com/en-us/ai-platform/augmented-analytics-software.html) across hundreds of enterprise customers.
- **Product Adoption Analytics Backend (0 → 1)**: Built the greenfield GCP analytics backend end-to-end (dbt, BigQuery), transforming warehouse usage data into data models for analyst-owned Looker Studio dashboards to answer questions about MAU, monthly active tenants, and feature adoption.
- **Customer Data Quality Diagnostics**: Built an internal Python and SQL web application running daily data-profiling checks (missing data, granularity mismatches, input inconsistencies) across customer source feeds, tracing downstream impact and posting automated alerts to Slack.
