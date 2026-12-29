---
title: "Shipping Reliable NestJS Backends: State Machines, Idempotency & Transactional Outbox"
date: "2026-11-04"
description: "Engineering lessons from building the PromptWork hospitality job-matching backend with NestJS, Prisma, PostgreSQL 15, Redis, and Google Cloud Run."
tags: ["NestJS", "TypeScript", "PostgreSQL", "Prisma", "Backend"]
coverImage: "/blogs/nestjs-outbox-idempotency.png"
featured: true
readingTime: 5
---

When mobile clients retry requests on flaky networks, naive REST APIs create duplicate bookings, skip status transitions, or drop asynchronous notifications.

While working on **PromptWork Backend** at **ITIM Co., Ltd. (iTim Plus)**, we structured the system as a modular NestJS/TypeScript monolith with strict correctness boundaries.

## 1. Split Public API and Private Worker

The codebase compiles two distinct Cloud Run entry points from shared `domain`, `platform`, and `testing` libraries:

- **`apps/api`**: Handles authenticated HTTP traffic, Google Identity Platform token verification, RBAC guards, and Redis rate limiting.
- **`apps/worker`**: Consumes transactional outbox records and relays events reliably to Google Cloud Pub/Sub.

## 2. State Machine + Transactional Outbox + Idempotency

Every critical mutation runs inside a single PostgreSQL transaction via Prisma:

1. Verify the caller's `Idempotency-Key` so network retries return deterministic results without duplicate writes.
2. Validate allowed domain state transitions through a strict **Finite State Machine**.
3. Append both an **Audit Log / Status History** entry with actor identity and an **Outbox Event** in the same atomic commit.

This guarantees that business state, auditability, and downstream Pub/Sub events never drift out of sync.
