<!--
Sync Impact Report
Version change: 1.0.0 -> 1.1.0
Modified principles:
- I. Specification Authority -> I. Specification Authority
- II. Clean Architecture Boundaries -> II. Adapter-Based Architecture Boundaries
- III. Simple, Maintainable Code -> III. Strict TypeScript and Maintainable Code
- IV. Performance By Design -> IV. Edge Performance By Design
- V. Verifiable Delivery -> V. Verifiable Delivery
Added sections:
- None
Removed sections:
- None
Templates requiring updates:
- UPDATED .specify/templates/plan-template.md
- UPDATED .specify/templates/spec-template.md
- UPDATED .specify/templates/tasks-template.md
Active feature artifacts:
- UPDATED specs/001-multi-channel-booking-bot/spec.md
- UPDATED specs/001-multi-channel-booking-bot/checklists/requirements.md
Follow-up TODOs:
- None
-->
# NawBot Constitution

## Core Principles

### I. Specification Authority

Every feature MUST be implemented from the active specification, plan, and task list.
Implementation choices MUST trace back to explicit requirements, acceptance scenarios, or
documented assumptions. If code, tests, or product behavior conflicts with the current
specification, the specification MUST be clarified or amended before implementation
continues. This keeps upcoming specifications authoritative instead of advisory.

### II. Adapter-Based Architecture Boundaries

Code MUST be organized around clear responsibilities, explicit dependencies, and stable
interfaces. Domain behavior MUST remain separate from delivery mechanisms such as UI,
transport, persistence, or third-party integrations unless the specification explicitly
requires coupling. Shared utilities MUST be introduced only when they remove real
duplication across current requirements. This protects the codebase from accidental
complexity as features accumulate.

External messaging platform APIs, including WhatsApp, Telegram, and future patient
channels, MUST be isolated behind Adapter Design Pattern implementations. Core booking,
identity verification, scheduling, Cascade Delay, Standby Queue, and notification logic
MUST depend on project-owned ports or interfaces, never directly on vendor SDKs,
webhook payloads, or platform-specific response formats. Each adapter MUST translate
between the platform contract and the core contract so a channel can be replaced or
added without changing business rules.

### III. Strict TypeScript and Maintainable Code

Implementations MUST prefer straightforward control flow, descriptive names, cohesive
modules, and local reasoning over clever abstractions. New code MUST follow existing
project conventions and MUST leave touched areas easier to understand than before.
Complexity, indirection, or broad refactoring MUST be justified in the implementation
plan. This ensures clean code remains a measurable delivery requirement.

TypeScript code MUST use strict typing with no implicit `any`, no unchecked platform
payload access, and no type assertions that bypass validation at external boundaries.
Unknown data from messaging platforms, dashboards, webhooks, storage, or identity
providers MUST be parsed or validated before entering core business logic. Public
interfaces, adapter contracts, domain models, and task-critical return values MUST be
typed explicitly so compiler errors reveal integration drift before runtime.

### IV. Edge Performance By Design

Each feature plan MUST define measurable performance goals or explicitly state why no
new performance constraint applies. Implementations MUST avoid unnecessary work,
unbounded resource growth, avoidable blocking operations, and repeated expensive
computations in hot paths. Any change that affects latency, throughput, memory, bundle
size, startup time, or rendering responsiveness MUST include a validation method. This
makes optimization part of design, not a late cleanup step.

Edge-executed paths MUST minimize cold-start cost, synchronous blocking, payload size,
network round trips, and per-request memory growth. Platform adapters MUST perform only
the transformation and validation needed at the boundary, then hand normalized data to
core logic. Performance validation MUST cover edge-relevant latency, concurrency, and
resource usage for webhook handling, booking confirmation, live dashboard updates, and
patient notifications when those paths are touched.

### V. Verifiable Delivery

Each user story MUST include an independent verification path that proves the specified
behavior works without relying on unrelated stories. Required tests, checks, or manual
validation steps MUST be listed before implementation tasks are considered complete.
Bug fixes MUST include regression coverage when the behavior is stable and testable.
This ensures completed work can be reviewed against the specification and maintained
with confidence.

## Engineering Constraints

Plans MUST record real source paths, dependency boundaries, data ownership, and any
performance budgets before implementation starts. New dependencies MUST be justified by
the specification and selected only when existing project tools cannot satisfy the
requirement cleanly. Persistent data formats, public interfaces, and integration
contracts MUST be treated as stable once specified; breaking changes require an amended
specification and migration notes.

Messaging platform integration plans MUST name the core port or interface, each adapter
implementation, the normalized message and notification models, and the validation
strategy for platform payloads. TypeScript configuration MUST enforce strict compiler
checks for all production code, and exceptions MUST be documented as constitution
violations until removed.

## Development Workflow

Work MUST proceed in this order: specification, plan, tasks, implementation, validation.
The plan MUST pass the Constitution Check before Phase 0 research and again after Phase
1 design. Tasks MUST be grouped by independently testable user story and include any
required architecture, performance, and validation work. Reviews MUST verify that the
implementation follows the specification, respects architectural boundaries, and meets
the stated performance goals.

Reviews of messaging integrations MUST confirm that platform-specific code lives only
inside adapters and that core business logic is testable without vendor SDKs or live
platform APIs. Reviews of TypeScript changes MUST confirm strict compiler compliance,
explicit boundary validation, and removal of avoidable assertions or unsafe casts.

## Governance

This constitution supersedes informal project practices when they conflict. Amendments
MUST include the rationale, expected impact on templates or active specs, and a semantic
version bump. MAJOR versions remove or redefine principles in a backward-incompatible
way. MINOR versions add principles or materially expand governance. PATCH versions make
clarifications that do not change obligations.

Compliance is reviewed during planning, task generation, implementation review, and
validation. Any intentional violation MUST be documented in the plan's Complexity
Tracking section with the rejected simpler alternative. Active specifications and
templates MUST be updated in the same change when a constitutional amendment changes
their required content.

**Version**: 1.1.0 | **Ratified**: 2026-07-11 | **Last Amended**: 2026-07-11
