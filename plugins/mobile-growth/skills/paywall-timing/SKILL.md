---
name: paywall-timing
description: "Audit when to show or suppress a subscription paywall in onboarding, after first value or on a premium feature tap. Use for early exits, duplicate prompts or paywall frequency."
---

# Paywall timing

**When should a mobile app show a paywall?** Test a prompt after a useful result or a deliberate premium action. Resolve entitlement and competing screens first.

## Trace the existing path

Follow a fresh install and a restored account from launch to the first useful output. Mark the exact callback where the result becomes visible. Count every paywall presenter, including remote configuration and navigation observers.

Start in the current app. Identify the entry point, state owner, persisted keys, UI presenter and event sink. Cite actual paths and symbols. For a design without code, label assumptions and work from the supplied flow. Keep user records, receipts and secrets out of examples.

## Apply in order

| Situation | Next action | Why |
| --- | --- | --- |
| Entitled, loading, pending or another modal visible | Defer and re-read the current state | Cold starts can race the entitlement cache |
| Explicit locked action with a free account | Open the relevant plan sheet and save the requested action | A purchase should resume the task |
| Automatic placement | Require value delivered, no recent dismissal and space in the session budget | An empty result or timer proves little |

Use [the TypeScript decision example](examples/decision.ts) as a boundary test. Its inputs are normalized by the caller. Adapt it to the existing stack and change numeric defaults only with an explicit hypothesis.

- **iOS** · Resolve current entitlements and finish the transition before presenting. Scope the coordinator to the signed-in account and active scene.
- **Android** · Reconcile purchases after reconnect. Let a single lifecycle-aware owner consume the presentation request across recreation.

## Deliver

Draw the trigger order and identify which presenter owns dismissal. Include the exact continuation after success and a cold-start regression.

Read [the experiment and failure case](references/experiment.md) before proposing a rollout. For an audit, report observed evidence, the first failing state, a minimal fix and a test. For implementation, use existing abstractions, add regression tests and report what ran. Keep the current behavior available behind a reversible switch. Do not publish a build, change live pricing or send real events as part of this skill.

## Evidence

**Hinge** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/hinge). The Hinge listing raises a question about access to ranked matches. Test a transparent export boundary while preserving every free result.

[Apple subscriptions](https://developer.apple.com/app-store/subscriptions/) · [Play subscription lifecycles](https://developer.android.com/google/play/billing/subscriptions)

Verify current platform, region and audience rules before release. Treat the proposed behavior as a hypothesis.

## Existing PostHog setup

Check for an existing PostHog SDK, analytics wrapper or authorized PostHog MCP connection during the audit. If present, follow [the integration guide](../../integrations/posthog/README.md). If this skill was copied alone, use the [public guide](https://github.com/eliseorobles/mobile-app-growth-skills/tree/main/plugins/mobile-growth/integrations/posthog). If absent, continue without installing analytics.

**Funnel** · Compare preview to render to first verified charge within 14 days. Keep all eligible assignments in the experiment denominator and segment by entry point. Check prior entitlement before counting an interception.

Map `value_visible`, `paywall_decided`, `paywall_rendered`, `first_paid` to existing event names before proposing instrumentation. Use aggregate reads only within the authorized project. Return the event mapping, missing signals and a reproducible query or observed result. Do not emit test events or change a live flag or dashboard.
