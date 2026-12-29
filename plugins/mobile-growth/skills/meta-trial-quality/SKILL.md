---
name: meta-trial-quality
description: "Audit Meta Ads app events, free-trial quality, attribution, duplicate subscription reporting and paid conversion. Use for high trial volume with poor paid retention."
---

# Meta trial quality

**How do you optimize Meta ads for users who actually pay?** Separate a free trial, a qualified trial and the first verified charge. Optimize against the deepest reliable event with sufficient volume and valid consent.

## Trace the existing path

Build an event ownership matrix across the app SDK, attribution provider, store backend and RevenueCat or equivalent. Match sandbox events by lifecycle ID and event kind. Verify legal basis, platform permissions, eligible audience and provider configuration before any forwarding.

Start in the current app. Identify the entry point, state owner, persisted keys, UI presenter and event sink. Cite actual paths and symbols. For a design without code, label assumptions and work from the supplied flow. Keep user records, receipts and secrets out of examples.

## Apply in order

| Situation | Next action | Why |
| --- | --- | --- |
| No permission, unknown identity, test environment or duplicate | Suppress external delivery and keep billing functional | Server forwarding does not remove privacy obligations |
| Trial begins | Use the configured trial signal with no fabricated purchase value | Projected lifetime value is not collected revenue |
| Verified first charge | Emit one eligible conversion from one authoritative source | Renewals and delayed conversions can share a vendor event name |

Use [the TypeScript decision example](examples/decision.ts) as a boundary test. Its inputs are normalized by the caller. Adapt it to the existing stack and change numeric defaults only with an explicit hypothesis.

- **iOS** · Check ATT requirements and the actual tracking authorization. Use approved privacy-preserving measurement paths where applicable. Do not construct a replacement identifier.
- **Android** · Verify purchase state on the backend and check user-data disclosures and advertising choices. Keep tokens and account identifiers out of test reports.

## Deliver

Return the source-of-truth matrix, event-level reconciliation and a synthetic test payload without user identifiers. State when volume or consent prevents a recommendation.

Read [the experiment and failure case](references/experiment.md) before proposing a rollout. For an audit, report observed evidence, the first failing state, a minimal fix and a test. For implementation, use existing abstractions, add regression tests and report what ran. Keep the current behavior available behind a reversible switch. Do not publish a build, change live pricing or send real events as part of this skill.

## Evidence

**Dicero** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/dicero). The Dicero listing raises a signal-quality question. Treat qualified trials as proxies and validate them against actual collections on a later cohort.

[RevenueCat to Meta event mapping](https://www.revenuecat.com/docs/integrations/attribution/facebook-ads) · [Apple tracking and privacy](https://developer.apple.com/app-store/user-privacy-and-data-use/) · [Google Play user data](https://support.google.com/googleplay/android-developer/answer/10144311?hl=en)

Verify current platform, region and audience rules before release. Treat the proposed behavior as a hypothesis.

## Existing PostHog setup

Check for an existing PostHog SDK, analytics wrapper or authorized PostHog MCP connection during the audit. If present, follow [the integration guide](../../integrations/posthog/README.md). If this skill was copied alone, use the [public guide](https://github.com/eliseorobles/mobile-app-growth-skills/tree/main/plugins/mobile-growth/integrations/posthog). If absent, continue without installing analytics.

**Funnel** · Compare first verified charges per mature trial by consented source. Keep the qualified proxy optional. Reconcile campaign cost against first payments and exclude renewals. This path never forwards data to Meta.

Map `trial_started`, `trial_qualified`, `first_paid` to existing event names before proposing instrumentation. Use aggregate reads only within the authorized project. Return the event mapping, missing signals and a reproducible query or observed result. Do not emit test events or change a live flag or dashboard.
