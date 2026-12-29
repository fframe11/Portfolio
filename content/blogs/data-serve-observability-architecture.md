---
title: "Designing Config-Driven Data Quality & Schema Drift Governance with PySpark"
date: "2026-10-14"
description: "How Data Serve (SDOQAP) separates data quality rules from pipeline code using JSON policies, quarantine routing, and white-box executive observability."
tags: ["Data Engineering", "PySpark", "FastAPI", "Observability", "Lakehouse"]
coverImage: "/blogs/data-serve-observability.png"
featured: true
readingTime: 5
---

Hardcoding null checks, range thresholds, and deduplication logic inside ETL jobs creates brittle pipelines. Every time a business rule changes, engineers have to edit code, wait for CI, and redeploy batch jobs.

While building **Data Serve (SDOQAP)**, I designed the validation layer to be **config-driven and upstream-first**.

## 1. JSON-Controlled PySpark Validation Rules

Instead of embedding column assertions inside Python transformations, Data Serve reads declarative JSON rule sets at runtime. Analysts and data engineers can add range bounds, uniqueness checks, or regex rules without touching pipeline code.

- **Clean records** move smoothly from Bronze to Silver and Gold tables.
- **Violating records** are isolated into a dedicated quarantine layer with row-level failure reasons.
- **Downstream BI and ML consumers** query a Trust-Check API before loading datasets.

## 2. Halting Silent Schema Drift

Silent upstream schema changes break dashboards days later. Data Serve intercepts structural drift before ingestion, halts unsafe writes, and creates a **Pending Approval** governance proposal indexed in Elasticsearch and PostgreSQL.

## 3. Benchmarking at Scale

We validated the architecture against both the **Student Course Score** white-box dataset and a **541,000-row Online Retail** benchmark, surfacing live Quality Scores, compliance percentages, and estimated financial risk exposure (COPDQ) in a React + Recharts executive dashboard.

- **Live Demo:** [etl-v2.vercel.app](https://etl-v2.vercel.app)
- **Source Code:** [github.com/fframe11/ETL-V2](https://github.com/fframe11/ETL-V2)
