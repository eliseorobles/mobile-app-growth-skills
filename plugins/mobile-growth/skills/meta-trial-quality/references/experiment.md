# Meta trial quality experiment

Separate a free trial, a qualified trial and the first verified charge. Optimize against the deepest reliable event with sufficient volume and valid consent.

## Test one change

First reconcile a closed cohort in a sandbox. If authorized for a future campaign experiment, compare trial optimization with first-paid optimization using a platform split test. Hold creative, geography and spend rules constant.

- **Primary measure** · Spend divided by distinct first-time payers in a fixed attribution window after trials mature. Show paid conversion per trial separately. With zero payers report no observed conversions.
- **Guardrail and rollback** · Track refunds, renewals miscounted as acquisition and event duplication. Disable the new sender on any unauthorized event or double report.

Choose the eligible population and assignment key before exposure. Persist assignment through retries. Agree on the smallest useful effect, harm limits, sample size and observation window before launch. Compare mature cohorts by assignment, including people who never see the treatment. Report counts and uncertainty. A small or immature sample remains inconclusive.

## Minimum event contract

| Event | Record or assert |
| --- | --- |
| trial_started | One lifecycle start with no purchase revenue |
| trial_qualified | Optional custom signal with a declared delay and renewal condition |
| first_paid | Verified first charge, currency and deduplication identity held server-side |

Use allowed first-party data only. Where measurement is permitted, add an opaque assignment key, UTC occurrence time, variant and app version. Keep stable event identities for retries. Suppress disallowed collection at the source.

## Worked example with synthetic data

Campaign A spends $300 on 60 trials with 6 first payments. B spends $300 on 30 trials with 9 payments. Cost per trial favors A at $5 versus $10. Cost per payer favors B at $33.33 versus $50. Check uncertainty before reallocating.

## Regression to reproduce

Replay trial start, first charge, identical webhook and renewal. Expect one first payment. In RevenueCat’s documented default mapping, renewals can also emit Subscribe. Verify the actual mapping in Events Manager.

Reproduce with a fixture, run through both branches and verify the state change and the absence of unintended side effects. The [decision code](../examples/decision.ts) is pure so the same inputs can be replayed offline.

## Reading

**Dicero** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/dicero). The Dicero listing raises a signal-quality question. Treat qualified trials as proxies and validate them against actual collections on a later cohort.

[RevenueCat to Meta event mapping](https://www.revenuecat.com/docs/integrations/attribution/facebook-ads) · [Apple tracking and privacy](https://developer.apple.com/app-store/user-privacy-and-data-use/) · [Google Play user data](https://support.google.com/googleplay/android-developer/answer/10144311?hl=en)
