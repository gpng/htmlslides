# [Feature name] — Tasks

**Plan:** specs/features/{feature-name}-plan.md

---

## Convention

### Task naming

`[ID] [P?] Description`

- `[P]` marks tasks that can run in parallel with other `[P]` tasks in the same phase
- Tasks within a phase are blocked by the completion of all tasks in the previous phase
- Tests must be written and confirmed failing (red) before the corresponding implementation tasks begin

---

## Tasks

- [ ] [Setup / scaffolding if needed]
- [ ] Write tests for [behaviour] — confirm failing
- [ ] Implement [behaviour]
- [ ] Write tests for [behaviour] — confirm failing
- [ ] Implement [behaviour]
- [ ] Run drift detection: compare implementation against spec
- [ ] Open MR for review
