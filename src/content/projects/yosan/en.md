---
title: "Yosan: a finance assistant on Telegram and the web, and the pipeline that watches it"
summary: A finance assistant for personal and small-business money that saves entries only when you confirm them and answers questions from your own records, with a data pipeline that watches how well it answers. In progress.
category: portfolio
order: 15
status: wip
stack: Python · FastAPI · PydanticAI · Vue 3 · Postgres · dlt · dbt · DuckDB · Dagster
coverAlt: "Illustration: a phone showing a message and a draft card with a tick and a cross, joined by a pipe through three stations to a dashboard of bars, under the word “Yosan”, captioned “A finance assistant”, with “Pipeline” spelled out below."
links:
  - { label: Repository, href: "https://github.com/NabilRobert/ava-finance-agent", primary: true }
  - { label: Real runs, href: "https://github.com/NabilRobert/ava-finance-agent/blob/main/docs/real-runs.md" }
  - { label: Benchmark, href: "https://github.com/NabilRobert/ava-finance-agent/blob/main/docs/benchmark.md" }
---

Yosan (予算, “budget”) keeps track of personal and small-business money. You write an entry the way you’d text it, such as “kopi 35rb”, on Telegram or in the web app, and ask questions that are answered from your own entries. Around it sits an observability pipeline: it reads only the metadata of each request, never the documents or the amounts, and turns it into a warehouse and a dashboard that show where Yosan is slow, costly or wrong.

- **Entries, saved only on confirm:** rules, not a model, read the amount from a message, and Yosan shows a draft card. Nothing is saved until you tap ✓, and the amount or category can be changed first. Each person keeps a home currency, rupiah or yen, and totals never mix the two. The bot and the web app speak Indonesian, English and Japanese.
- **Ask:** a PydanticAI agent answers from your own entries and from Yosan’s help pages. Its tools see only the asker’s records and can run behind mcp-gateway with its prompt-injection check, as they did in the measured runs. Every answer is streamed with citations and checked against what the tools returned. The bot and the web app share one conversation.
- **Privacy rules:** Yosan replaces the frozen finance tracker and takes over its 17 privacy and safety rules. Nothing is kept about a newcomer until they accept the user agreement, and new people wait for approval. Photos are encrypted, Postgres row-level security is a second wall behind each query’s owner filter, a deletion can be undone for 3 days, and backups are encrypted with a restore drill.
- **The pipeline:** an hourly dlt ingest into Parquet files and DuckDB, dbt with block checks and 8 marts, one for each morning question, Dagster jobs with retries and Telegram alerts, OpenTelemetry traces to agent-observability, and an Evidence dashboard. The same marts build in BigQuery’s free sandbox from synthetic data, and a compare finds all 12 tables the same as DuckDB’s.
- **Measured:** 200 questions asked of synthetic people on gpt-5-mini gave 184 grounded answers, blocked every planted injection, and cost $0.13. The whole answer’s p95 was 12.5 s, inside the 15 s bar; the first words’ p95 was 8.5 s, missing the 3 s bar, because tool calls come before the first word. An offline suite of 32 questions with known answers, run three times, got every checkable answer right (81 of 81), with every answer grounded and no leaks. On a local 4B model the whole answer’s p95 was 22.1 s, so the bar is met only on the hosted model.
- **Status:** in progress. The pipeline, the warehouse, Yosan, the bot, the web app and the BigQuery target are built, with 860 Python tests. Until its release gate is signed on the deployed code, it handles only made-up data. Also left: scoring the failure classifier. It reads why a run failed from metadata alone, and it must beat a simple rule by 10 points of macro-F1 on hand-labelled failed runs, or the rule ships instead. The pipeline is also planned as the capstone of the Data Engineering Zoomcamp.
