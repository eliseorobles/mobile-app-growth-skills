---
name: credit-limits
description: "Design quota exhaustion, usage meters, AI generation credits, consumable packs and top-up recovery. Use for depleted balances, duplicate deductions and failed jobs."
---

# Credit limits and top-ups

**What should an app do when credits run out?** Keep the draft, explain the exact shortfall and reconcile in-flight work before offering a top-up. Separate purchased balances from recurring allowances.

## Trace the existing path

Follow one job from price quote to reservation, settlement or reversal. Check server ledger uniqueness by account and job, transaction replay, concurrent devices, refund rules and whether the next reset is real.

Start in the current app. Identify the entry point, state owner, persisted keys, UI presenter and event sink. Cite actual paths and symbols. For a design without code, label assumptions and work from the supplied flow. Keep user records, receipts and secrets out of examples.

## Apply in order

| Situation | Next action | Why |
| --- | --- | --- |
| Unresolved reservation or stale balance | Reconcile using the original job ID | A slow generation is not a second sale |
| Sufficient available balance | Atomically reserve once and settle on success or release on failure | Two devices can see the same balance |
| Insufficient balance | Show exact cost, remaining units, real reset if applicable, smaller job and eligible pack | A visible alternative prevents a dead end |

Use [the TypeScript decision example](examples/decision.ts) as a boundary test. Its inputs are normalized by the caller. Adapt it to the existing stack and change numeric defaults only with an explicit hypothesis.

- **iOS** · Review App Review 3.1.1 for purchased credits. Keep purchased units separate from any resetting allowance and reconcile verified purchases with a durable ledger.
- **Android** · Verify each purchase token before fulfillment. Handle pending payments separately and consume eligible purchases after a durable grant with replay protection.

## Deliver

Return the ledger transitions, uniqueness constraints, a shortfall message and a two-device race test. Keep the final authorization on the server.

Read [the experiment and failure case](references/experiment.md) before proposing a rollout. For an audit, report observed evidence, the first failing state, a minimal fix and a test. For implementation, use existing abstractions, add regression tests and report what ran. Keep the current behavior available behind a reversible switch. Do not publish a build, change live pricing or send real events as part of this skill.

## Evidence

**Royal Kingdom** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/royal-kingdom). Royal Kingdom’s listing concerns a move budget. Make a resource limit intelligible before the user spends it.

[Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) · [Google Play Billing integration](https://developer.android.com/google/play/billing/integrate)

Verify current platform, region and audience rules before release. Treat the proposed behavior as a hypothesis.

## Existing PostHog setup

Check for an existing PostHog SDK, analytics wrapper or authorized PostHog MCP connection during the audit. If present, follow [the integration guide](../../integrations/posthog/README.md). If this skill was copied alone, use the [public guide](https://github.com/eliseorobles/mobile-app-growth-skills/tree/main/plugins/mobile-growth/integrations/posthog). If absent, continue without installing analytics.

**Funnel** · Check 24-hour completion after a confirmed shortfall by free or paid route. Reconcile holds and reversals in the server ledger only. Do not forward ledger rows.

Map `balance_blocked`, `blocked_job_finished` to existing event names before proposing instrumentation. Use aggregate reads only within the authorized project. Return the event mapping, missing signals and a reproducible query or observed result. Do not emit test events or change a live flag or dashboard.
