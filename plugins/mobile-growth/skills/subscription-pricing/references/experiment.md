# Subscription pricing and offers experiment

Filter by verified eligibility and storefront availability before ordering plans. Show the full charge and billing interval for every option.

## Test one change

Assign first-time eligible accounts within storefront. Compare monthly-first with annual-first using the same products and disclosure. Do not change trial length in this test.

- **Primary measure** · Day 35 net store proceeds per assigned account, reported in a consistent currency by storefront. Include refunds through the cutoff and report later adjustments separately.
- **Guardrail and rollback** · Track accidental renewals, refunds, payment failures and the share missing standard options. Stop on a single confirmed paywall and checkout price mismatch.

Choose the eligible population and assignment key before exposure. Persist assignment through retries. Agree on the smallest useful effect, harm limits, sample size and observation window before launch. Compare mature cohorts by assignment, including people who never see the treatment. Report counts and uncertainty. A small or immature sample remains inconclusive.

## Minimum event contract

| Event | Record or assert |
| --- | --- |
| offer_set_resolved | Product set version, storefront and eligibility status |
| plan_selected | Product identifier and ordering arm |
| purchase_verified | Charge amount in minor units and currency in the internal ledger |

Use allowed first-party data only. Where measurement is permitted, add an opaque assignment key, UTC occurrence time, variant and app version. Keep stable event identities for retries. Suppress disallowed collection at the source.

## Worked example with synthetic data

Arm A brings in $450 after refunds from 300 assigned accounts. Arm B earns $510 from 400. B has more revenue but lower proceeds per account at $1.28 versus $1.50.

## Regression to reproduce

Restore a previous subscriber on a new phone with unknown eligibility. Render the verified base products only. Change storefront before purchase and require a refreshed selection.

Reproduce with a fixture, run through both branches and verify the state change and the absence of unintended side effects. The [decision code](../examples/decision.ts) is pure so the same inputs can be replayed offline.

## Reading

**Subway Surfers** · Ayo Omolewa’s [public video listing](https://ayoships.com/work/subway-surfers). The Subway Surfers listing asks how monetization changes an experience. Here the inputs are visible plan choices and store eligibility. Exclude inferred wealth.

[Apple subscriptions](https://developer.apple.com/app-store/subscriptions/) · [Google Play subscription policy](https://support.google.com/googleplay/android-developer/answer/9900533?hl=en) · [Play subscription lifecycles](https://developer.android.com/google/play/billing/subscriptions)
