# Spec Workflow — Slide Editor

## Repository structure

```
specs/
  features/{feature-name}.md          Feature specs (source of truth)
  plans/{NN}-{feature-name}-plan.md   Implementation plans (numbered chronologically)
  plans/{NN}-{feature-name}-tasks.md  Task breakdowns (paired with plan by prefix)
  apis/{api-name}.yaml                OpenAPI specs
  templates/                          Templates for all new files
```

`{NN}` is a zero-padded sequence number (00, 01, 02…) reflecting execution order. Plan and tasks share the same prefix.

Use `templates/SPEC_TEMPLATE.md` for new feature specs.
Use `templates/PLAN_TEMPLATE.md` for new implementation plans.
Use `templates/TASKS_TEMPLATE.md` for new task breakdowns.

Engineering principles are in `CONSTITUTION.md` — all plans must pass a constitution check before implementation begins.

## Branch and commit conventions

Branch naming: `spec/{feature-name}`
Commit messages:
- `spec: add {feature-name}`
- `spec: update {feature-name} — {one-line summary}`
- `plan: add {NN}-{feature-name}`
- `tasks: add {NN}-{feature-name}`

## Creating or updating a spec

1. Create a branch: `git checkout -b spec/{feature-name}`
2. Write or update the spec file using the template
3. Commit and push
4. Open an MR for review

## Creating an implementation plan (after spec is ratified)

1. Run constitution check: "Read CONSTITUTION.md and specs/features/{feature-name}.md. Does this spec conflict with any constitutional principle?"
2. Create plan in `specs/plans/{NN}-{feature-name}-plan.md` using `templates/PLAN_TEMPLATE.md`; document any deviations. Use next available sequence number
3. Create tasks in `specs/plans/{NN}-{feature-name}-tasks.md` using `templates/TASKS_TEMPLATE.md`; derive from the plan
4. Commit and open MR for review before implementation begins

### What belongs in the plan vs tasks

**Plan** = decisions and technical design. The plan is a self-contained reference doc that anyone can pick up to understand the full scope, rationale, and implementation design. It contains:
- Context: why this change is being made, what prompted it
- Technical approach and key decisions (what was chosen over alternatives, and why)
- Data model changes
- Detailed technical design: file-level impact, function signatures, API contracts, component structure, state logic — the *what* and *why* for each area affected
- Dependencies, performance targets, open questions

**Tasks** = execution order. The tasks file is a sequenced checklist of discrete work items derived from the plan. It answers "what do I do next?" and follows the test-first convention:
- Ordered steps (do X before Y)
- Test-write-implement rhythm (write tests → confirm failing → implement)
- No design rationale — that lives in the plan

## Plan quality checks

Before committing a plan, verify:
- Every new function specifies behaviour fully — if the implementer has to invent output format, sentence templates, or mapping tables, that's a missing design decision. Plans decide, implementation executes
- Every new file specifies its path and which existing pattern it follows (e.g. "follows SignInButton pattern in molecules/")
- Spec ambiguities are resolved before the plan is finalised — don't carry "TBD" into tasks

## Phase scoping

**Principle:** Never remove something still referenced. Never reference something that doesn't exist yet.

**Constraint:** Every phase must end with `typecheck` and `test` passing. If a phase can't end green, it's scoped wrong — reorder or merge phases until it can.

## Task quality checks

Before committing tasks, verify:
- **No overlapping file edits across phases.** If a deletion phase says "clean up all imports across codebase" but a later phase rewrites some of those files, scope the deletion to files NOT touched later. Otherwise you hit conflicts
- **Verification tasks (typecheck, test runs) are never [P].** They gate on everything else in the phase
- **Cross-task dependencies within a phase are explicit.** [P] markers show what CAN parallel, but non-[P] tasks that depend on a specific [P] task must say so (e.g. "Depends on 6.1")
- **One file = one task.** Multiple sequential edits to the same file should be a single task with sub-bullets, not separate tasks. Splitting adds tracking noise without parallelism benefit
- **Point to existing patterns.** When tests or components follow existing conventions, name the specific file to follow (e.g. "Follow patterns in existing match-actions.test.ts")

## Spec quality checks

Before committing a spec draft, verify:
- Every user-facing state is named (happy path, empty, error, loading, edge cases)
- No ambiguous pronouns ("it", "they", "the system") — name every actor and object
- No deferred decisions ("TBD", "to be discussed") — resolve before committing
- Every requirement is falsifiable — "fast" is not a requirement, "p95 < 400ms" is
- No implementation details — specs describe *what* and *why*, not *how*. No file paths, function names, class names, framework APIs, or code snippets. Implementation decisions belong in plans

## Drift detection

To check implementation conformance:
> "Read specs/features/{feature-name}.md and compare against [implementation path]. Where does the implementation diverge from the spec?"

To check whether a spec change conflicts with existing specs:
> "Read all files in specs/features/ and tell me whether this proposed change to {feature-name} conflicts with anything in the existing spec set."
