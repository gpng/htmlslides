# [Feature name] — Implementation Plan

**Spec:** specs/features/{feature-name}.md

---

## Context

Capture both the *motivation* and the *delta*. Anyone picking up this plan should understand the full picture without reading prior conversations or diffing the spec against the codebase.

- **Why**: What prompted this change, what problem it solves, the intended outcome
- **What's changing**: Summary of what's being added, removed, or modified relative to the current state. The spec is the source of truth for requirements — this section describes the journey from current state to that target

---

## Constitution check

Verify against `CONSTITUTION.md` before proceeding. Note any deviations with reason and mitigation.

| Article | Status | Notes |
|---|---|---|
| I — Test-First | Pass / Deviation | |
| II — Data Access Through DAOs | Pass / Deviation | |
| III — Server Actions Through Safe-Actions | Pass / Deviation | |

---

## Technical approach

Summarise the implementation strategy in 2-4 sentences. What is the core technical decision? What approach was chosen over alternatives, and why?

---

## Data model

| Entity | Key fields | Notes |
|---|---|---|
| | | |

---

## Technical design

Detailed breakdown of changes by area. For each affected area, describe *what* changes and *why*. Include file paths, function signatures, component structure, API contracts, and state logic. This section should be detailed enough for a developer to implement from without further context.

### [Area 1 — e.g. Data access layer]

- What changes and why
- Function signatures, types, key logic

### [Area 2 — e.g. Server actions]

- What changes and why

### [Area N — e.g. UI]

- What changes and why

---

## Dependencies

| Dependency | Type | Status |
|---|---|---|
| | | |

---

## Performance targets (optional — include only when measurable)

| Concern | Spec target | Notes |
|---|---|---|
| | | |

---

## Open technical questions

Nothing should remain here when the plan is approved.

| Question | Owner | Due |
|---|---|---|
| | | |
