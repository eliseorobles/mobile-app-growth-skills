---
name: rules-vs-ml
description: "Choose a rules baseline, ranked recommendations or an ML policy for mobile personalization. Use for sparse outcomes, cold starts, drift and unsafe model decisions."
---

# Personalization with rules or machine learning

**When should a mobile app use rules instead of machine learning?** Keep access, privacy and eligibility deterministic. Use a model only to rank allowed choices when it beats a simple baseline on future data and in a monitored experiment.

## Trace the existing path

Write the exact decision, prediction time, available features and delayed label. Rebuild examples as of decision time. Look for future purchases leaking into features, selection bias from the old policy and missing new-user data.

Start in the current app. Identify the entry point, state owner, persisted keys, UI presenter and event sink. Cite actual paths and symbols. For a design without code, label assumptions and work from the supplied flow. Keep user records, receipts and secrets out of examples.

## Apply in order

| Situation | Next action | Why |
| --- | --- | --- |
| No valid options or missing consent | Choose an allowed neutral state | Scoring must never override a hard exclusion |
| Sparse data, missing features, expired model or timeout | Use the declared baseline ordering | A reliable fallback bounds the failure cost |
| Evidence of incremental benefit and healthy latency | Rank only the filtered set, then revalidate output IDs | A model can return stale or unauthorized items |

Use [the TypeScript decision example](examples/decision.ts) as a boundary test. Its inputs are normalized by the caller. Adapt it to the existing stack and change numeric defaults only with an explicit hypothesis.

- **iOS** · Version the on-device model and feature schema together. Measure latency and energy on an older supported phone. Clear personal features on account change.
- **Android** · Benchmark cold starts on a low-memory device. Keep inference off the UI thread, enforce a deadline and retain the baseline if downloads fail.

## Deliver

Return a baseline rule, a time-ordered evaluation split, latency budget, holdout design and safe fallback. List which decisions the model never controls.

Read [the experiment and failure case](references/experiment.md) before proposing a rollout. For an audit, report observed evidence, the first failing state, a minimal fix and a test. For implementation, use existing abstractions, add regression tests and report what ran. Keep the current behavior available behind a reversible switch. Do not publish a build, change live pricing or send real events as part of this skill.

## Evidence

**TikTok** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/tiktok). The TikTok listing covers on-device models. Model count alone gives no evidence of incremental benefit for a new decision.

[Google ML guide to re-ranking](https://developers.google.com/machine-learning/recommendation/dnn/re-ranking) · [Apple tracking and privacy](https://developer.apple.com/app-store/user-privacy-and-data-use/) · [Google Play user data](https://support.google.com/googleplay/android-developer/answer/10144311?hl=en)

Verify current platform, region and audience rules before release. Treat the proposed behavior as a hypothesis.

## Existing PostHog setup

Check for an existing PostHog SDK, analytics wrapper or authorized PostHog MCP connection during the audit. If present, follow [the integration guide](../../integrations/posthog/README.md). If this skill was copied alone, use the [public guide](https://github.com/eliseorobles/mobile-app-growth-skills/tree/main/plugins/mobile-growth/integrations/posthog). If absent, continue without installing analytics.

**Experiment** · Measure seven-day useful actions per assigned account, including fallback traffic. Break down cold starts and latency buckets. Keep scores and raw features outside event payloads.

Map `decision_context`, `rank_exposed`, `useful_action` to existing event names before proposing instrumentation. Use aggregate reads only within the authorized project. Return the event mapping, missing signals and a reproducible query or observed result. Do not emit test events or change a live flag or dashboard.
