# Prompt Template — Tasks

**Plan:** specs/plans/01-prompt-template-plan.md

---

## Convention

### Task naming

`[ID] [P?] Description`

- `[P]` marks tasks that can run in parallel with other `[P]` tasks in the same phase
- Tasks within a phase are blocked by the completion of all tasks in the previous phase
- Tests must be written and confirmed failing (red) before the corresponding implementation tasks begin

---

## Tasks

### Phase 1 — Template content and clipboard utility

- [ ] 1.1 [P] Create `src/utils/prompt-template.ts` — hardcoded `PROMPT_TEMPLATE` string constant covering all spec topics (structure, canvas, styling, supported/unsupported, output format, examples)
- [ ] 1.2 [P] Write tests for `src/utils/clipboard.ts` — test success case (mock navigator.clipboard.writeText), fallback case (writeText rejects, execCommand used), and both-fail case. Confirm failing
- [ ] 1.3 Implement `src/utils/clipboard.ts` — `copyToClipboard(text: string): Promise<boolean>` with Clipboard API + execCommand fallback

### Phase 2 — Modal component

- [ ] 2.1 Write tests for `PromptTemplateModal` — test: renders nothing when `open=false`, renders template content when `open=true`, calls `onClose` on backdrop click, calls `onClose` on Escape key, copy button triggers clipboard write and shows "Copied!" feedback. Confirm failing
- [ ] 2.2 Implement `src/components/PromptTemplateModal.tsx` — fixed overlay, scrollable content, close button, copy button with success/failure states

### Phase 3 — Editor integration

- [ ] 3.1 Write tests for Editor — test: "AI Prompt" button exists in header, clicking it opens modal, modal can be dismissed. Confirm failing
- [ ] 3.2 Implement Editor changes — add state, button, and `PromptTemplateModal` render

### Phase 4 — Verification

- [ ] 4.1 Run `pnpm typecheck` — confirm clean
- [ ] 4.2 Run `pnpm test` — confirm all passing
- [ ] 4.3 Run drift detection: compare implementation against spec
