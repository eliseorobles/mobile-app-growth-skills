---
name: subscription-pricing
description: "Choose monthly, annual, introductory and returning-subscriber offers using store eligibility and declared needs. Use for pricing experiments, plan ordering and trial disclosures."
---

# Subscription pricing and offers

**Which subscription offer should a user see?** Filter by verified eligibility and storefront availability before ordering plans. Show the full charge and billing interval for every option.

## Trace the existing path

List product identifiers, regions, currencies, base plans, trial terms and how the app learns past eligibility. Compare the text on the paywall with the actual native purchase sheet. Inspect the default selection after a storefront change.

Start in the current app. Identify the entry point, state owner, persisted keys, UI presenter and event sink. Cite actual paths and symbols. For a design without code, label assumptions and work from the supplied flow. Keep user records, receipts and secrets out of examples.

## Apply in order

| Situation | Next action | Why |
| --- | --- | --- |
| Store data stale or offer missing | Refresh or show a verified standard plan without trial language | Cached trial promises can be false |
| Verified intro or win-back eligibility | Display the matching store offer alongside standard terms | A lapsed account is not necessarily eligible |
| Several valid plans | Honor a stated duration preference and expose alternatives | Ability to pay cannot be inferred from a device or sensitive trait |

Use [the TypeScript decision example](examples/decision.ts) as a boundary test. Its inputs are normalized by the caller. Adapt it to the existing stack and change numeric defaults only with an explicit hypothesis.

- **iOS** · Use the localized StoreKit product price and current introductory eligibility for the subscription group. Check billing terms again at purchase.
- **Android** · Read current ProductDetails and select the matching eligible offer token. Show all pricing phases and refresh stale responses.

## Deliver

Provide an eligibility matrix, exact renewal copy with localized placeholders, and a test for an unavailable trial or mismatched offer token.

Read [the experiment and failure case](references/experiment.md) before proposing a rollout. For an audit, report observed evidence, the first failing state, a minimal fix and a test. For implementation, use existing abstractions, add regression tests and report what ran. Keep the current behavior available behind a reversible switch. Do not publish a build, change live pricing or send real events as part of this skill.

## Evidence

**Subway Surfers** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/subway-surfers). The Subway Surfers listing asks how monetization changes an experience. Here the inputs are visible plan choices and store eligibility. Exclude inferred wealth.

[Apple subscriptions](https://developer.apple.com/app-store/subscriptions/) · [Google Play subscription policy](https://support.google.com/googleplay/android-developer/answer/9900533?hl=en) · [Play subscription lifecycles](https://developer.android.com/google/play/billing/subscriptions)

Verify current platform, region and audience rules before release. Treat the proposed behavior as a hypothesis.

## Existing PostHog setup

Check for an existing PostHog SDK, analytics wrapper or authorized PostHog MCP connection during the audit. If present, follow [the integration guide](../../integrations/posthog/README.md). If this skill was copied alone, use the [public guide](https://github.com/eliseorobles/mobile-app-growth-skills/tree/main/plugins/mobile-growth/integrations/posthog). If absent, continue without installing analytics.

**Experiment** · Compare plan mix by storefront within the assigned population. Reconcile day-35 proceeds and refunds in the store ledger, with one currency per comparison. Never multiply views by list price.

Map `offer_set_resolved`, `plan_selected`, `purchase_verified` to existing event names before proposing instrumentation. Use aggregate reads only within the authorized project. Return the event mapping, missing signals and a reproducible query or observed result. Do not emit test events or change a live flag or dashboard.
