<!--
Sync Impact Report
Version change: template -> 1.0.0
Modified principles:
- Placeholder Principle 1 -> I. Specification Authority
- Placeholder Principle 2 -> II. Clean Architecture Boundaries
- Placeholder Principle 3 -> III. Simple, Maintainable Code
- Placeholder Principle 4 -> IV. Performance By Design
- Placeholder Principle 5 -> V. Verifiable Delivery
Added sections:
- Engineering Constraints
- Development Workflow
Removed sections:
- None
Templates requiring updates:
- UPDATED .specify/templates/plan-template.md
- UPDATED .specify/templates/spec-template.md
- UPDATED .specify/templates/tasks-template.md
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

### II. Clean Architecture Boundaries

Code MUST be organized around clear responsibilities, explicit dependencies, and stable
interfaces. Domain behavior MUST remain separate from delivery mechanisms such as UI,
transport, persistence, or third-party integrations unless the specification explicitly
requires coupling. Shared utilities MUST be introduced only when they remove real
duplication across current requirements. This protects the codebase from accidental
complexity as features accumulate.

### III. Simple, Maintainable Code

Implementations MUST prefer straightforward control flow, descriptive names, cohesive
modules, and local reasoning over clever abstractions. New code MUST follow existing
project conventions and MUST leave touched areas easier to understand than before.
Complexity, indirection, or broad refactoring MUST be justified in the implementation
plan. This ensures clean code remains a measurable delivery requirement.

### IV. Performance By Design

Each feature plan MUST define measurable performance goals or explicitly state why no
new performance constraint applies. Implementations MUST avoid unnecessary work,
unbounded resource growth, avoidable blocking operations, and repeated expensive
computations in hot paths. Any change that affects latency, throughput, memory, bundle
size, startup time, or rendering responsiveness MUST include a validation method. This
makes optimization part of design, not a late cleanup step.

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

## Development Workflow

Work MUST proceed in this order: specification, plan, tasks, implementation, validation.
The plan MUST pass the Constitution Check before Phase 0 research and again after Phase
1 design. Tasks MUST be grouped by independently testable user story and include any
required architecture, performance, and validation work. Reviews MUST verify that the
implementation follows the specification, respects architectural boundaries, and meets
the stated performance goals.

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

**Version**: 1.0.0 | **Ratified**: 2026-07-11 | **Last Amended**: 2026-07-11
