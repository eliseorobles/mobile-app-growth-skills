# Personalization with rules or machine learning experiment

Keep access, privacy and eligibility deterministic. Use a model only to rank allowed choices when it beats a simple baseline on future data and in a monitored experiment.

## Test one change

First log shadow predictions without changing user-visible decisions where permitted. Compare chronological holdouts. Then randomize the eligible population between baseline and candidate, including cold starts.

- **Primary measure** · Accounts completing a useful recommended action within seven days per assigned account. Report absolute lift, uncertainty and cold-start performance.
- **Guardrail and rollback** · Monitor p95 latency, missing features, opt-outs, invalid IDs and exposure concentration. Immediately fall back on invalid candidates or an expired model.

Choose the eligible population and assignment key before exposure. Persist assignment through retries. Agree on the smallest useful effect, harm limits, sample size and observation window before launch. Compare mature cohorts by assignment, including people who never see the treatment. Report counts and uncertainty. A small or immature sample remains inconclusive.

## Minimum event contract

| Event | Record or assert |
| --- | --- |
| decision_context | Policy version, allowed set size and fallback reason |
| rank_exposed | Selected allowed item class and latency bucket |
| useful_action | Mature label joined by opaque decision key |

Use allowed first-party data only. Where measurement is permitted, add an opaque assignment key, UTC occurrence time, variant and app version. Keep stable event identities for retries. Suppress disallowed collection at the source.

## Worked example with synthetic data

Rules produce 80 outcomes from 1,000 accounts. A model produces 84 from 1,000. The observed lift is 0.4 percentage points. With such small counts relative to the difference, keep the baseline until the predeclared evidence threshold is met.

## Regression to reproduce

Inject an unknown ID with the highest score, time out the model and remove every eligible item. Expect baseline, baseline and no suggestion respectively. Re-run evaluation with features available only before the recommendation.

Reproduce with a fixture, run through both branches and verify the state change and the absence of unintended side effects. The [decision code](../examples/decision.ts) is pure so the same inputs can be replayed offline.

## Reading

**TikTok** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/tiktok). The TikTok listing covers on-device models. Model count alone gives no evidence of incremental benefit for a new decision.

[Google ML guide to re-ranking](https://developers.google.com/machine-learning/recommendation/dnn/re-ranking) · [Apple tracking and privacy](https://developer.apple.com/app-store/user-privacy-and-data-use/) · [Google Play user data](https://support.google.com/googleplay/android-developer/answer/10144311?hl=en)
