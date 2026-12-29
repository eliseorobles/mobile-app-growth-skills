---
name: returning-users
description: "Plan reactivation after inactivity, a returning-user home screen, a stale saved project or a lapsed subscription. Use for return sessions, welcome-back screens and win-back prompts."
---

# Returning users and win-back

**What should a lapsed user see on the first session back?** Restore a trusted task and give the user one easy way to finish it. Check access separately from inactivity.

## Trace the existing path

Identify the last meaningful action rather than last background sync. Segment dormancy relative to normal usage cadence. Inspect account switches, object ownership, deleted projects and entitlement refresh before showing any personal preview.

Start in the current app. Identify the entry point, state owner, persisted keys, UI presenter and event sink. Cite actual paths and symbols. For a design without code, label assumptions and work from the supplied flow. Keep user records, receipts and secrets out of examples.

## Apply in order

| Situation | Next action | Why |
| --- | --- | --- |
| Identity or access unresolved | Show a neutral home and let sync finish | Another account’s saved work must stay private |
| Same owner, valid task and current access | Offer resume with a visible alternative | Continuing often costs less effort than onboarding again |
| Stale task or no access | Offer a fresh template, read-only view where permitted or account management | Missing access is distinct from missing motivation |

Use [the TypeScript decision example](examples/decision.ts) as a boundary test. Its inputs are normalized by the caller. Adapt it to the existing stack and change numeric defaults only with an explicit hypothesis.

- **iOS** · Restore scene navigation only after account validation. Resolve StoreKit access independently of last-open time and redact protected previews when locked.
- **Android** · Validate restored state against current account and object permissions after process death. Refresh Play purchases and treat paused or held plans separately.

## Deliver

Specify the dormancy clock, validated fallback and exactly which banners are suppressed until after a successful task. Test a returning subscriber with a deleted draft.

Read [the experiment and failure case](references/experiment.md) before proposing a rollout. For an audit, report observed evidence, the first failing state, a minimal fix and a test. For implementation, use existing abstractions, add regression tests and report what ran. Keep the current behavior available behind a reversible switch. Do not publish a build, change live pricing or send real events as part of this skill.

## Evidence

**Duolingo** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/duolingo). The Duolingo listing highlights repeat use. Here meaningful completions distinguish a recovered habit from an app open.

[Apple subscriptions](https://developer.apple.com/app-store/subscriptions/) · [Play subscription lifecycles](https://developer.android.com/google/play/billing/subscriptions)

Verify current platform, region and audience rules before release. Treat the proposed behavior as a hypothesis.

## Existing PostHog setup

Check for an existing PostHog SDK, analytics wrapper or authorized PostHog MCP connection during the audit. If present, follow [the integration guide](../../integrations/posthog/README.md). If this skill was copied alone, use the [public guide](https://github.com/eliseorobles/mobile-app-growth-skills/tree/main/plugins/mobile-growth/integrations/posthog). If absent, continue without installing analytics.

**Retention** · Start at return eligibility. Count people completing on two distinct local days in the next seven days. Separate users who lost access from those with a stale draft.

Map `return_eligible`, `resume_decision`, `plan_finished` to existing event names before proposing instrumentation. Use aggregate reads only within the authorized project. Return the event mapping, missing signals and a reproducible query or observed result. Do not emit test events or change a live flag or dashboard.
