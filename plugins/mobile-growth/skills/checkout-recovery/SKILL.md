---
name: checkout-recovery
description: "Handle a closed paywall, cancelled purchase sheet, pending store transaction, billing error or lost subscription access. Use when checkout abandonment or duplicate retries are the problem."
---

# Checkout recovery

**What should happen after a user backs out of checkout?** Keep the task intact. A dismissal, store cancellation, pending transaction and verified payment need separate outcomes.

## Trace the existing path

Trace a purchase ID across store callbacks, receipt verification, app resume and backend notifications. Check whether navigation errors and user cancellations are counted together. Separately inspect where people manage an existing subscription.

Start in the current app. Identify the entry point, state owner, persisted keys, UI presenter and event sink. Cite actual paths and symbols. For a design without code, label assumptions and work from the supplied flow. Keep user records, receipts and secrets out of examples.

## Apply in order

| Situation | Next action | Why |
| --- | --- | --- |
| Verified active access or pending payment | Resume once if verified, otherwise show processing with a status refresh | A second purchase can create confusion |
| Dismissal or cancelled sheet | Return to the saved task without another modal. Keep plans available on request | Closing a sheet is a valid outcome |
| Known failure, expired access or renewal off | Provide an explicit retry for failure, a return path for expiry and management for active plans | Cancellation of renewal can leave paid time intact |

Use [the TypeScript decision example](examples/decision.ts) as a boundary test. Its inputs are normalized by the caller. Adapt it to the existing stack and change numeric defaults only with an explicit hypothesis.

- **iOS** · Separate StoreKit user cancellation and pending outcomes from thrown errors. Verify transaction updates even after the original view disappears.
- **Android** · Separate USER_CANCELED from pending and service errors. Re-query on resume, verify on the backend and acknowledge eligible purchases once.

## Deliver

Return a state diagram, the retry policy, draft ownership, and a duplicate-callback test. Keep account cancellation reachable without a retention survey.

Read [the experiment and failure case](references/experiment.md) before proposing a rollout. For an audit, report observed evidence, the first failing state, a minimal fix and a test. For implementation, use existing abstractions, add regression tests and report what ran. Keep the current behavior available behind a reversible switch. Do not publish a build, change live pricing or send real events as part of this skill.

## Evidence

**Black Friday** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/black-friday). The public Black Friday topic concerns discount presentation. Preserve a real comparison price and avoid countdowns that restart on dismissal.

[StoreKit purchase results](https://developer.apple.com/documentation/storekit/product/purchaseresult) · [Google Play Billing integration](https://developer.android.com/google/play/billing/integrate) · [Google Play subscription policy](https://support.google.com/googleplay/android-developer/answer/9900533?hl=en)

Verify current platform, region and audience rules before release. Treat the proposed behavior as a hypothesis.

## Existing PostHog setup

Check for an existing PostHog SDK, analytics wrapper or authorized PostHog MCP connection during the audit. If present, follow [the integration guide](../../integrations/posthog/README.md). If this skill was copied alone, use the [public guide](https://github.com/eliseorobles/mobile-app-growth-skills/tree/main/plugins/mobile-growth/integrations/posthog). If absent, continue without installing analytics.

**Funnel** · Break down the first exit by normalized outcome. Exclude pending cases from voluntary exits, then check seven-day payment and task return separately. An access restore is not necessarily a new payment.

Map `checkout_exit`, `access_confirmed`, `task_resumed` to existing event names before proposing instrumentation. Use aggregate reads only within the authorized project. Return the event mapping, missing signals and a reproducible query or observed result. Do not emit test events or change a live flag or dashboard.
