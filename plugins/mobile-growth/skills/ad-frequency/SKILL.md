---
name: ad-frequency
description: "Set interstitial ad frequency caps and measure retention against ad revenue. Use for unexpected ads, ad fatigue, rewarded placements or churn after an impression."
---

# Mobile ad frequency

**How many interstitial ads should a mobile app show?** Compare conservative caps at predictable breaks using assigned users as the denominator. Keep task outcomes independent of bids and inventory.

## Trace the existing path

Map each placement to task state, consent and audience eligibility, foreground state, readiness, prior impressions and action count. Trace delayed callbacks. Separate rewarded ads, interstitials and ad-free entitlements.

Start in the current app. Identify the entry point, state owner, persisted keys, UI presenter and event sink. Cite actual paths and symbols. For a design without code, label assumptions and work from the supplied flow. Keep user records, receipts and secrets out of examples.

## Apply in order

| Situation | Next action | Why |
| --- | --- | --- |
| Ineligible, paid ad-free, first load, exit or mid-task | Suppress the interstitial | A lifecycle callback alone is not a natural break |
| Break ended, ad loaded late or another surface visible | Discard the opportunity | A stale callback can cover a new interaction |
| Eligible break with fresh inventory | Enforce spacing and cap, atomically reserve the slot and revalidate before display | Two ad SDK callbacks can race |

Use [the TypeScript decision example](examples/decision.ts) as a boundary test. Its inputs are normalized by the caller. Adapt it to the existing stack and change numeric defaults only with an explicit hypothesis.

- **iOS** · Use an active scene and a single presentation coordinator. Keep close controls accessible. Recheck privacy and app category constraints.
- **Android** · Bind presentation to a resumed activity. Invalidate the placement token on navigation and keep interstitials out of launch, exit and Back handling.

## Deliver

Return a placement map, cap ownership and reset policy, a late-load test and an estimate of revenue displaced by churn. Check child-directed restrictions before considering ads.

Read [the experiment and failure case](references/experiment.md) before proposing a rollout. For an audit, report observed evidence, the first failing state, a minimal fix and a test. For implementation, use existing abstractions, add regression tests and report what ran. Keep the current behavior available behind a reversible switch. Do not publish a build, change live pricing or send real events as part of this skill.

## Evidence

**Block Blast** · Ayo Omolewa’s [written investigation](https://ayoships.com/breakdowns/block-blast). Omolewa describes a game rule tied to ad value in a particular build. Make the separation testable by removing bid inputs from gameplay and verifying identical seeded replays.

[AdMob interstitial placements](https://support.google.com/admob/answer/6201362?hl=en) · [Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)

Verify current platform, region and audience rules before release. Treat the proposed behavior as a hypothesis.

## Existing PostHog setup

Check for an existing PostHog SDK, analytics wrapper or authorized PostHog MCP connection during the audit. If present, follow [the integration guide](../../integrations/posthog/README.md). If this skill was copied alone, use the [public guide](https://github.com/eliseorobles/mobile-app-growth-skills/tree/main/plugins/mobile-growth/integrations/posthog). If absent, continue without installing analytics.

**Experiment** · Compare next task and day-seven retention across assigned caps including people with no impression. Join eligible net ad proceeds and store adjustments outside the event count.

Map `ad_opportunity`, `ad_impression`, `next_task_started` to existing event names before proposing instrumentation. Use aggregate reads only within the authorized project. Return the event mapping, missing signals and a reproducible query or observed result. Do not emit test events or change a live flag or dashboard.
